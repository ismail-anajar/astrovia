import "server-only";

import { createHash, randomBytes } from "node:crypto";
import { cache } from "react";

import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { prisma } from "@/lib/prisma";

const SESSION_COOKIE = "astrovia_admin_session";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

export type AdminSessionUser = {
  id: string;
  email: string;
  name: string;
};

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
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
    redirect("/admin/login");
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
