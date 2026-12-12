"use client";

import { Trash2Icon } from "lucide-react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/admin/ui/alert-dialog";
import { Button } from "@/components/admin/ui/button";

type DeleteActionProps = {
  id: number;
  itemLabel: string;
  action: (formData: FormData) => Promise<void>;
  layout?: "icon" | "button";
};

export default function DeleteAction({
  id,
  itemLabel,
  action,
  layout = "icon",
}: DeleteActionProps) {
  return (
    <AlertDialog>
      <AlertDialogTrigger
        render={
          <Button
            variant={layout === "icon" ? "ghost" : "destructive"}
            size={layout === "icon" ? "icon-sm" : "default"}
            className={
              layout === "icon"
                ? "text-muted-foreground hover:text-destructive"
                : undefined
            }
            aria-label={`Delete ${itemLabel}`}
          />
        }
      >
        <Trash2Icon />
        {layout === "button" ? "Delete" : null}
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete {itemLabel}?</AlertDialogTitle>
          <AlertDialogDescription>
            This permanently removes the item. This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <form action={action} className="contents">
            <input type="hidden" name="id" value={id} />
            <AlertDialogAction type="submit" variant="destructive">
              Delete
            </AlertDialogAction>
          </form>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
