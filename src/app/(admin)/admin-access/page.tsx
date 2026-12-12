import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { ExternalLinkIcon, ShieldCheckIcon } from "lucide-react";

import { getAdminSession } from "@/lib/auth";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/admin/ui/card";

import LoginForm from "./LoginForm";

export const metadata: Metadata = {
  title: "Admin Access",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminAccessPage() {
  const session = await getAdminSession();
  if (session) redirect("/admin");

  return (
    <main className="flex min-h-svh items-center justify-center bg-gradient-to-br from-background via-muted/50 to-primary/10 p-4 sm:p-6">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader>
          <div className="mb-2 flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <ShieldCheckIcon className="size-5" />
          </div>
          <CardTitle className="text-2xl">Admin access</CardTitle>
          <CardDescription>
            Sign in with your password, then confirm the 6-digit code sent to
            your email.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <LoginForm />
        </CardContent>
        <CardFooter className="justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <ExternalLinkIcon className="size-3.5" />
            View the public site
          </Link>
        </CardFooter>
      </Card>
    </main>
  );
}
