"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  BriefcaseBusinessIcon,
  CircleHelpIcon,
  ExternalLinkIcon,
  HomeIcon,
  ImagesIcon,
  InboxIcon,
  InfoIcon,
  LayoutDashboardIcon,
  Share2Icon,
  UsersIcon,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/admin/ui/sidebar";
import UserMenu from "@/components/admin/UserMenu";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboardIcon },
  { href: "/admin/home-page", label: "Home page", icon: HomeIcon },
  { href: "/admin/about-page", label: "About page", icon: InfoIcon },
  { href: "/admin/footer", label: "Footer & social", icon: Share2Icon },
  { href: "/admin/services", label: "Services", icon: BriefcaseBusinessIcon },
  { href: "/admin/team", label: "Team", icon: UsersIcon },
  { href: "/admin/portfolio", label: "Portfolio", icon: ImagesIcon },
  { href: "/admin/faqs", label: "FAQs", icon: CircleHelpIcon },
  { href: "/admin/inquiries", label: "Inquiries", icon: InboxIcon },
];

export default function AdminSidebar({
  user,
  newInquiryCount,
}: {
  user: { name: string; email: string };
  newInquiryCount: number;
}) {
  const pathname = usePathname();

  return (
    <Sidebar variant="inset" collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" render={<Link href="/admin" />}>
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-sm font-semibold text-primary-foreground">
                A
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold">Astrovia Admin</span>
                <span className="truncate text-xs text-muted-foreground">
                  Content management
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Manage</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => {
                const active =
                  item.href === "/admin"
                    ? pathname === "/admin"
                    : pathname === item.href ||
                      pathname.startsWith(`${item.href}/`);

                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      render={<Link href={item.href} />}
                      isActive={active}
                      tooltip={item.label}
                    >
                      <item.icon />
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                    {item.href === "/admin/inquiries" &&
                    newInquiryCount > 0 ? (
                      <SidebarMenuBadge className="bg-primary text-primary-foreground">
                        {newInquiryCount}
                      </SidebarMenuBadge>
                    ) : null}
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-auto">
          <SidebarGroupLabel>Site</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  render={
                    <Link href="/" target="_blank" rel="noreferrer" />
                  }
                  tooltip="View site"
                >
                  <ExternalLinkIcon />
                  <span>View site</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <UserMenu user={user} />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
