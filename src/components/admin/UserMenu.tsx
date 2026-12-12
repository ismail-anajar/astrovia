"use client";

import { useTransition } from "react";

import { ChevronsUpDownIcon, LogOutIcon } from "lucide-react";

import { logoutAction } from "@/app/(admin)/admin/actions/auth";
import { Avatar, AvatarFallback } from "@/components/admin/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/admin/ui/dropdown-menu";
import { SidebarMenuButton } from "@/components/admin/ui/sidebar";

export default function UserMenu({
  user,
}: {
  user: { name: string; email: string };
}) {
  const [pending, startTransition] = useTransition();

  const source = user.name.trim() || user.email;
  const parts = source.split(/\s+/).filter(Boolean);
  const initials = (
    parts.length > 1
      ? `${parts[0].charAt(0)}${parts[1].charAt(0)}`
      : source.slice(0, 2)
  ).toUpperCase();

  function handleSignOut() {
    startTransition(() => {
      void logoutAction();
    });
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<SidebarMenuButton size="lg" />}
      >
        <Avatar className="size-8">
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
        <div className="grid flex-1 text-left text-sm leading-tight">
          <span className="truncate font-medium">{user.name || "Admin"}</span>
          <span className="truncate text-xs text-muted-foreground">
            {user.email}
          </span>
        </div>
        <ChevronsUpDownIcon className="ml-auto size-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side="top"
        align="start"
        sideOffset={6}
        className="min-w-56"
      >
        <DropdownMenuGroup>
          <DropdownMenuLabel className="font-normal">
            <span className="block truncate text-sm font-medium text-foreground">
              {user.name || "Admin"}
            </span>
            <span className="block truncate text-xs text-muted-foreground">
              {user.email}
            </span>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          variant="destructive"
          onClick={handleSignOut}
          disabled={pending}
        >
          <LogOutIcon />
          {pending ? "Signing out..." : "Sign out"}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
