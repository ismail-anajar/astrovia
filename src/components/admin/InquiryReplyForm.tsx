"use client";

import { useActionState, useState } from "react";
import { LoaderCircleIcon, SendIcon } from "lucide-react";

import {
  replyToInquiry,
  type ReplyInquiryState,
} from "@/app/(admin)/admin/actions/inquiries";
import { FormError } from "@/components/admin/FormBits";
import { Button } from "@/components/admin/ui/button";
import { Textarea } from "@/components/admin/ui/textarea";

const initialState: ReplyInquiryState = { status: "idle", message: "" };

export default function InquiryReplyForm({
  inquiryId,
  recipientName,
  recipientEmail,
}: {
  inquiryId: number;
  recipientName: string;
  recipientEmail: string;
}) {
  const [state, formAction, isPending] = useActionState(
    replyToInquiry,
    initialState,
  );
  const [message, setMessage] = useState("");

  return (
    <form action={formAction} className="grid gap-4">
      <input type="hidden" name="id" value={inquiryId} />
      {state.status === "error" ? <FormError message={state.message} /> : null}
      {state.status === "success" ? (
        <p className="rounded-xl bg-emerald-500/10 px-3 py-2 text-sm font-medium text-emerald-700 dark:text-emerald-400">
          {state.message}
        </p>
      ) : null}
      <div className="grid gap-1.5">
        <span className="text-sm font-medium">Reply to {recipientName}</span>
        <span className="text-xs text-muted-foreground">{recipientEmail}</span>
      </div>
      <Textarea
        name="message"
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        placeholder={`Write a response to ${recipientName}...`}
        maxLength={5000}
        required
        className="min-h-36"
      />
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs tabular-nums text-muted-foreground">
          {message.length}/5000
        </span>
        <Button type="submit" disabled={isPending || !message.trim()}>
          {isPending ? (
            <LoaderCircleIcon className="animate-spin" />
          ) : (
            <SendIcon />
          )}
          {isPending ? "Sending..." : "Send reply"}
        </Button>
      </div>
    </form>
  );
}
