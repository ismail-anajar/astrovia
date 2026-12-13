import { SidebarInset, SidebarProvider } from "@/components/admin/ui/sidebar";

import AdminHeader from "@/components/admin/AdminHeader";
import AdminSidebar from "@/components/admin/AdminSidebar";

export default function AdminShell({
  user,
  newInquiryCount,
  children,
}: {
  user: { name: string; email: string };
  newInquiryCount: number;
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider defaultOpen={false}>
      <AdminSidebar user={user} newInquiryCount={newInquiryCount} />
      <SidebarInset className="bg-muted/30">
        <AdminHeader />
        <div className="flex flex-1 flex-col gap-6 p-4 md:p-6 lg:p-8">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
