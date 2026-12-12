"use client";

import Link from "next/link";
import { useEffect } from "react";

import { HomeIcon, RefreshCwIcon } from "lucide-react";

import { Button } from "@/components/admin/ui/button";
import { Card, CardContent } from "@/components/admin/ui/card";

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Card className="w-full max-w-md">
        <CardContent className="grid gap-4 py-10 text-center">
          <div className="grid gap-1.5">
            <h2 className="font-heading text-xl font-semibold">
              Something went wrong
            </h2>
            <p className="text-sm text-muted-foreground">
              The admin page could not be loaded. Try again, or head back to the
              dashboard.
            </p>
            {error.digest ? (
              <p className="text-xs text-muted-foreground">
                Error digest: {error.digest}
              </p>
            ) : null}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button onClick={reset}>
              <RefreshCwIcon />
              Try again
            </Button>
            <Button variant="outline" render={<Link href="/admin" />}>
              <HomeIcon />
              Dashboard
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
