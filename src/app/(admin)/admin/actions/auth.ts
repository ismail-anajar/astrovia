"use server";

import { redirect } from "next/navigation";

import {
  createAdminSession,
  destroyAdminSession,
  verifyAdminCredentials,
} from "@/lib/auth";

export type LoginState = {
  error?: string;
  email?: string;
};

export async function loginAction(
  _state: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const next = String(formData.get("next") ?? "");

  if (!email || !password) {
    return { error: "Email and password are required.", email };
  }

  const user = await verifyAdminCredentials(email, password);

  if (!user) {
    return { error: "Invalid email or password.", email };
  }

  await createAdminSession(user.id);

  redirect(next.startsWith("/admin") ? next : "/admin");
}

export async function logoutAction(): Promise<void> {
  await destroyAdminSession();
  redirect("/admin/login");
}
