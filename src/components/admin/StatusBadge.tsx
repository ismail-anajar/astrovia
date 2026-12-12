import { cn } from "cn";

import { Badge } from "@/components/admin/ui/badge";

export function PublishBadge({ published }: { published: boolean }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "gap-1.5",
        published
          ? "border-emerald-600/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
          : "bg-muted text-muted-foreground",
      )}
    >
      <span
        className={cn(
          "size-1.5 rounded-full",
          published ? "bg-emerald-500" : "bg-muted-foreground/60",
        )}
      />
      {published ? "Published" : "Draft"}
    </Badge>
  );
}

const inquiryStyles: Record<string, string> = {
  NEW: "border-amber-600/20 bg-amber-500/10 text-amber-700 dark:text-amber-400",
  READ: "border-sky-600/20 bg-sky-500/10 text-sky-700 dark:text-sky-400",
  ARCHIVED: "bg-muted text-muted-foreground",
};

const inquiryLabels: Record<string, string> = {
  NEW: "New",
  READ: "Read",
  ARCHIVED: "Archived",
};

export function InquiryStatusBadge({ status }: { status: string }) {
  return (
    <Badge
      variant="outline"
      className={cn("gap-1.5", inquiryStyles[status])}
    >
      <span
        className={cn(
          "size-1.5 rounded-full",
          status === "NEW"
            ? "bg-amber-500"
            : status === "READ"
              ? "bg-sky-500"
              : "bg-muted-foreground/60",
        )}
      />
      {inquiryLabels[status] ?? status}
    </Badge>
  );
}
