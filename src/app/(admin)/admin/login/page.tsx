import { redirect } from "next/navigation";

import { getAdminSession } from "@/lib/auth";

import LoginForm from "./LoginForm";

export const metadata = {
  title: "Admin Login",
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const session = await getAdminSession();
  if (session) redirect("/admin");

  const { next } = await searchParams;

  return (
    <main className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-login-brand">
          <span>A</span>
          <div>
            <strong>Astrovia Admin</strong>
            <small>Content management</small>
          </div>
        </div>
        <h1>Sign in</h1>
        <p>Manage services, team, portfolio, FAQs, and inquiries.</p>
        <LoginForm next={next ?? "/admin"} />
      </div>
    </main>
  );
}
