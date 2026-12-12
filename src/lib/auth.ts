import "server-only";

import { createHash, randomBytes, randomInt } from "node:crypto";
import { cache } from "react";

import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { sendAdminLoginCode } from "@/lib/admin-login-email";
import { prisma } from "@/lib/prisma";

const SESSION_COOKIE = "astrovia_admin_session";
const LOGIN_COOKIE = "astrovia_admin_login";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const LOGIN_CODE_TTL_MS = 10 * 60 * 1000;
const LOGIN_CODE_MAX_ATTEMPTS = 5;
const LOGIN_RESEND_COOLDOWN_MS = 60 * 1000;
const LOGIN_CODE_HOURLY_LIMIT = 3;

export type AdminSessionUser = {
  id: string;
  email: string;
  name: string;
};

export type StartAdminLoginResult =
  | { status: "sent" }
  | { status: "rate-limited"; message: string }
  | { status: "email-failed" };

export type VerifyAdminLoginCodeResult =
  | { status: "success" }
  | { status: "error"; message: string };

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

function generateLoginCode(): string {
  return randomInt(0, 1_000_000).toString().padStart(6, "0");
}

async function createAdminLoginChallenge(userId: string) {
  const now = new Date();
  const cooldownStart = new Date(now.getTime() - LOGIN_RESEND_COOLDOWN_MS);
  const hourStart = new Date(now.getTime() - 60 * 60 * 1000);

  const [recent, hourlyCount] = await Promise.all([
    prisma.adminLoginCode.findFirst({
      where: { userId, createdAt: { gt: cooldownStart } },
      select: { id: true },
    }),
    prisma.adminLoginCode.count({
      where: { userId, createdAt: { gt: hourStart } },
    }),
  ]);

  if (recent) {
    return {
      status: "rate-limited" as const,
      message: "Please wait a minute before requesting another code.",
    };
  }

  if (hourlyCount >= LOGIN_CODE_HOURLY_LIMIT) {
    return {
      status: "rate-limited" as const,
      message: "Too many codes requested. Try again later.",
    };
  }

  // Keep the table tidy without a separate cron job.
  await prisma.adminLoginCode.deleteMany({
    where: {
      userId,
      OR: [{ expiresAt: { lte: now } }, { createdAt: { lte: hourStart } }],
    },
  });

  const token = randomBytes(32).toString("base64url");
  const code = generateLoginCode();
  const codeHash = await bcrypt.hash(code, 10);

  const challenge = await prisma.adminLoginCode.create({
    data: {
      tokenHash: hashToken(token),
      codeHash,
      userId,
      expiresAt: new Date(now.getTime() + LOGIN_CODE_TTL_MS),
    },
    select: { id: true },
  });

  return {
    status: "created" as const,
    id: challenge.id,
    token,
    code,
  };
}

async function setLoginChallengeCookie(token: string): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(LOGIN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: LOGIN_CODE_TTL_MS / 1000,
  });
}

export async function verifyAdminCredentials(
  email: string,
  password: string,
): Promise<AdminSessionUser | null> {
  const user = await prisma.adminUser.findUnique({
    where: { email: email.trim().toLowerCase() },
    select: { id: true, email: true, name: true, passwordHash: true },
  });

  if (!user) {
    // Keep the response time closer to a real password check.
    await bcrypt.compare(
      password,
      "$2b$12$C6UzMDM.H6dfI/f/IKcEeO7QBn8j4fFVX8Y7i8nW5B8N1mQ0fS9jS",
    );
    return null;
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) return null;

  return { id: user.id, email: user.email, name: user.name };
}

export async function startAdminLogin(
  user: AdminSessionUser,
): Promise<StartAdminLoginResult> {
  const challenge = await createAdminLoginChallenge(user.id);

  if (challenge.status === "rate-limited") {
    return challenge;
  }

  try {
    await sendAdminLoginCode({ email: user.email, code: challenge.code });
  } catch (error) {
    await prisma.adminLoginCode
      .delete({ where: { id: challenge.id } })
      .catch(() => {});
    console.error("[admin-auth] Could not send login code:", error);
    return { status: "email-failed" };
  }

  await setLoginChallengeCookie(challenge.token);
  return { status: "sent" };
}

export async function getAdminLoginChallenge(): Promise<{
  email: string;
  expiresAt: Date;
} | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(LOGIN_COOKIE)?.value;
  if (!token) return null;

  const challenge = await prisma.adminLoginCode.findUnique({
    where: { tokenHash: hashToken(token) },
    select: { expiresAt: true, user: { select: { email: true } } },
  });

  if (!challenge || challenge.expiresAt.getTime() <= Date.now()) {
    return null;
  }

  return { email: challenge.user.email, expiresAt: challenge.expiresAt };
}

export async function verifyAdminLoginCode(
  codeInput: string,
): Promise<VerifyAdminLoginCodeResult> {
  const code = codeInput.trim();
  if (!/^\d{6}$/.test(code)) {
    return { status: "error", message: "Enter the 6-digit code." };
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(LOGIN_COOKIE)?.value;
  if (!token) {
    return {
      status: "error",
      message: "Your code expired. Please sign in again.",
    };
  }

  const tokenHash = hashToken(token);
  const challenge = await prisma.adminLoginCode.findUnique({
    where: { tokenHash },
    select: {
      id: true,
      userId: true,
      codeHash: true,
      attempts: true,
      expiresAt: true,
    },
  });

  if (!challenge) {
    cookieStore.delete(LOGIN_COOKIE);
    return {
      status: "error",
      message: "Your code expired. Please sign in again.",
    };
  }

  if (challenge.expiresAt.getTime() <= Date.now()) {
    await prisma.adminLoginCode
      .delete({ where: { id: challenge.id } })
      .catch(() => {});
    cookieStore.delete(LOGIN_COOKIE);
    return {
      status: "error",
      message: "Your code expired. Please sign in again.",
    };
  }

  if (challenge.attempts >= LOGIN_CODE_MAX_ATTEMPTS) {
    await prisma.adminLoginCode
      .delete({ where: { id: challenge.id } })
      .catch(() => {});
    cookieStore.delete(LOGIN_COOKIE);
    return {
      status: "error",
      message: "Too many attempts. Please sign in again.",
    };
  }

  const valid = await bcrypt.compare(code, challenge.codeHash);

  if (!valid) {
    const attempts = challenge.attempts + 1;

    if (attempts >= LOGIN_CODE_MAX_ATTEMPTS) {
      await prisma.adminLoginCode
        .delete({ where: { id: challenge.id } })
        .catch(() => {});
      cookieStore.delete(LOGIN_COOKIE);
      return {
        status: "error",
        message: "Too many attempts. Please sign in again.",
      };
    }

    await prisma.adminLoginCode.update({
      where: { id: challenge.id },
      data: { attempts },
    });

    return {
      status: "error",
      message: `Invalid code. ${LOGIN_CODE_MAX_ATTEMPTS - attempts} attempts left.`,
    };
  }

  await prisma.adminLoginCode
    .delete({ where: { id: challenge.id } })
    .catch(() => {});
  cookieStore.delete(LOGIN_COOKIE);
  await createAdminSession(challenge.userId);

  return { status: "success" };
}

export async function createAdminSession(userId: string): Promise<void> {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);

  await prisma.adminSession.create({
    data: {
      tokenHash: hashToken(token),
      userId,
      expiresAt,
    },
  });

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

export const getAdminSession = cache(
  async (): Promise<AdminSessionUser | null> => {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE)?.value;

    if (!token) return null;

    const tokenHash = hashToken(token);
    const session = await prisma.adminSession.findUnique({
      where: { tokenHash },
      select: {
        expiresAt: true,
        user: { select: { id: true, email: true, name: true } },
      },
    });

    if (!session) return null;

    if (session.expiresAt.getTime() <= Date.now()) {
      await prisma.adminSession.delete({ where: { tokenHash } }).catch(() => {});
      return null;
    }

    return session.user;
  },
);

export async function requireAdmin(): Promise<AdminSessionUser> {
  const user = await getAdminSession();
  if (!user) {
    redirect("/admin-access");
  }
  return user;
}

export async function destroyAdminSession(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  if (token) {
    await prisma.adminSession
      .delete({ where: { tokenHash: hashToken(token) } })
      .catch(() => {});
  }

  cookieStore.delete(SESSION_COOKIE);
}

export async function hasAdminSessionCookie(): Promise<boolean> {
  const cookieStore = await cookies();
  return Boolean(cookieStore.get(SESSION_COOKIE)?.value);
}
