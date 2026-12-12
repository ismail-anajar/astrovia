import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { ArrowLeftIcon, MailCheckIcon } from "lucide-react";

import { getAdminLoginChallenge } from "@/lib/auth";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/admin/ui/card";

import VerifyForm from "./VerifyForm";

export const metadata: Metadata = {
  title: "Verify Admin Access",
  robots: {
    index: false,
    follow: false,
  },
};

function maskEmail(email: string): string {
  const [name, domain] = email.split("@");
  if (!domain) return email;
  const visible = name.slice(0, 1);
  return `${visible}${"*".repeat(Math.max(name.length - 1, 2))}@${domain}`;
}

export default async function VerifyAdminAccessPage() {
  const challenge = await getAdminLoginChallenge();
  if (!challenge) redirect("/admin-access");

  return (
    <main className="flex min-h-svh items-center justify-center bg-gradient-to-br from-background via-muted/50 to-primary/10 p-4 sm:p-6">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader>
          <div className="mb-2 flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <MailCheckIcon className="size-5" />
          </div>
          <CardTitle className="text-2xl">Check your email</CardTitle>
          <CardDescription>
            We sent a 6-digit code to{" "}
            <span className="font-medium text-foreground">
              {maskEmail(challenge.email)}
            </span>
            . It expires in 10 minutes.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <VerifyForm />
        </CardContent>
        <CardFooter className="justify-center">
          <Link
            href="/admin-access"
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeftIcon className="size-3.5" />
            Use a different account
          </Link>
        </CardFooter>
      </Card>
    </main>
  );
}
