import { requireAdmin } from "@/lib/auth";
import { getNewInquiryCount } from "@/lib/admin-data";

import AdminShell from "./AdminShell";

export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, newInquiryCount] = await Promise.all([
    requireAdmin(),
    getNewInquiryCount(),
  ]);

  return (
    <AdminShell user={user} newInquiryCount={newInquiryCount}>
      {children}
    </AdminShell>
  );
}
