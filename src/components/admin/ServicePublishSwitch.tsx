"use client";

import { useOptimistic, useTransition } from "react";

import { cn } from "cn";

import { setServicePublished } from "@/app/(admin)/admin/actions/content";
import { Switch } from "@/components/admin/ui/switch";

type ServicePublishSwitchProps = {
  id: number;
  title: string;
  published: boolean;
};

export default function ServicePublishSwitch({
  id,
  title,
  published,
}: ServicePublishSwitchProps) {
  const [optimisticPublished, setOptimisticPublished] = useOptimistic(published);
  const [isPending, startTransition] = useTransition();

  function handleCheckedChange(next: boolean) {
    if (isPending) return;

    startTransition(async () => {
      setOptimisticPublished(next);
      await setServicePublished(id, next);
    });
  }

  return (
    <div className="flex items-center gap-2.5">
      <Switch
        checked={optimisticPublished}
        onCheckedChange={handleCheckedChange}
        aria-label={`${optimisticPublished ? "Unpublish" : "Publish"} ${title}`}
        aria-busy={isPending}
      />
      <span
        className={cn(
          "min-w-16 text-xs font-medium",
          optimisticPublished
            ? "text-emerald-700 dark:text-emerald-400"
            : "text-muted-foreground",
          isPending && "animate-pulse",
        )}
        aria-live="polite"
      >
        {isPending
          ? "Saving..."
          : optimisticPublished
            ? "Published"
            : "Draft"}
      </span>
    </div>
  );
}
