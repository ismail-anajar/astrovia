import Link from "next/link";

import { FileQuestionIcon, HomeIcon } from "lucide-react";

import { Badge } from "@/components/admin/ui/badge";
import { Button } from "@/components/admin/ui/button";
import { Card, CardContent } from "@/components/admin/ui/card";

export default function AdminNotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Card className="w-full max-w-md">
        <CardContent className="grid place-items-center gap-4 py-10 text-center">
          <div className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <FileQuestionIcon className="size-6" />
          </div>
          <Badge variant="secondary">404</Badge>
          <div className="grid gap-1.5">
            <h2 className="font-heading text-xl font-semibold">
              Page not found
            </h2>
            <p className="text-sm text-muted-foreground">
              This admin page does not exist or the item was removed.
            </p>
          </div>
          <Button render={<Link href="/admin" />}>
            <HomeIcon />
            Back to dashboard
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
