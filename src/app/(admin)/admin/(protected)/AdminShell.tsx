import { logoutAction } from "../actions/auth";
import type { AdminSessionUser } from "@/lib/auth";

import AdminNav from "./AdminNav";

export default function AdminShell({
  user,
  children,
}: {
  user: AdminSessionUser;
  children: React.ReactNode;
}) {
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <span>A</span>
          <div>
            <strong>Astrovia Admin</strong>
            <small>Content management</small>
          </div>
        </div>
        <AdminNav />
        <div className="admin-sidebar-footer">
          <span>{user.email}</span>
          <form action={logoutAction}>
            <button type="submit" className="admin-logout">
              Sign out
            </button>
          </form>
        </div>
      </aside>
      <div className="admin-main">{children}</div>
    </div>
  );
}
