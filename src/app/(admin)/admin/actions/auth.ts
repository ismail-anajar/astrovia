"use server";

import { redirect } from "next/navigation";

import {
  destroyAdminSession,
  startAdminLogin,
  verifyAdminCredentials,
  verifyAdminLoginCode,
} from "@/lib/auth";

export type LoginState = {
  error?: string;
  email?: string;
};

export type VerifyState = {
  error?: string;
};

export async function loginAction(
  _state: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Email and password are required.", email };
  }

  const user = await verifyAdminCredentials(email, password);

  if (!user) {
    return { error: "Invalid email or password.", email };
  }

  const result = await startAdminLogin(user);

  if (result.status === "rate-limited") {
    return { error: result.message, email };
  }

  if (result.status === "email-failed") {
    return {
      error: "We could not send the sign-in code. Please try again.",
      email,
    };
  }

  redirect("/admin-access/verify");
}

export async function verifyLoginCodeAction(
  _state: VerifyState,
  formData: FormData,
): Promise<VerifyState> {
  const code = String(formData.get("code") ?? "");
  const result = await verifyAdminLoginCode(code);

  if (result.status === "error") {
    return { error: result.message };
  }

  redirect("/admin");
}

export async function logoutAction(): Promise<void> {
  await destroyAdminSession();
  redirect("/admin-access");
}
