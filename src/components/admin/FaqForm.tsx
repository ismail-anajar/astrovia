"use client";

import Link from "next/link";
import { useActionState } from "react";

import {
  saveFaq,
  type AdminFormState,
} from "@/app/(admin)/admin/actions/content";
import { FormError, FormField } from "@/components/admin/FormBits";
import { Button } from "@/components/admin/ui/button";
import { Checkbox } from "@/components/admin/ui/checkbox";
import { Input } from "@/components/admin/ui/input";
import { Label } from "@/components/admin/ui/label";
import { Textarea } from "@/components/admin/ui/textarea";

const initialState: AdminFormState = { status: "idle", message: "" };

type FaqFormProps = {
  defaultValues?: {
    id: number;
    question: string;
    answer: string;
    slug: string;
    sortOrder: number;
    published: boolean;
  };
};

export default function FaqForm({ defaultValues }: FaqFormProps) {
  const [state, formAction, isPending] = useActionState(saveFaq, initialState);

  return (
    <form action={formAction} className="grid max-w-3xl gap-6">
      {defaultValues?.id ? (
        <input type="hidden" name="id" value={defaultValues.id} />
      ) : null}

      {state.status === "error" ? (
        <FormError message={state.message} />
      ) : null}

      <FormField
        label="Question"
        htmlFor="question"
        error={state.fieldErrors?.question?.[0]}
      >
        <Input
          id="question"
          name="question"
          defaultValue={defaultValues?.question}
          maxLength={500}
          required
          aria-invalid={Boolean(state.fieldErrors?.question) || undefined}
        />
      </FormField>

      <FormField
        label="Answer"
        htmlFor="answer"
        error={state.fieldErrors?.answer?.[0]}
      >
        <Textarea
          id="answer"
          name="answer"
          defaultValue={defaultValues?.answer}
          maxLength={5000}
          required
          className="min-h-40"
          aria-invalid={Boolean(state.fieldErrors?.answer) || undefined}
        />
      </FormField>

      <div className="grid gap-6 sm:grid-cols-2">
        <FormField
          label="Slug"
          htmlFor="slug"
          error={state.fieldErrors?.slug?.[0]}
          hint="Generated from the question when empty."
        >
          <Input
            id="slug"
            name="slug"
            defaultValue={defaultValues?.slug}
            maxLength={140}
            aria-invalid={Boolean(state.fieldErrors?.slug) || undefined}
          />
        </FormField>

        <FormField
          label="Sort order"
          htmlFor="sortOrder"
          error={state.fieldErrors?.sortOrder?.[0]}
        >
          <Input
            id="sortOrder"
            type="number"
            name="sortOrder"
            defaultValue={defaultValues?.sortOrder ?? 0}
            min={0}
            max={100000}
            aria-invalid={Boolean(state.fieldErrors?.sortOrder) || undefined}
          />
        </FormField>
      </div>

      <Label className="flex w-fit items-center gap-2 font-normal">
        <Checkbox
          id="published"
          name="published"
          defaultChecked={defaultValues?.published ?? true}
        />
        Published
      </Label>

      <div className="flex flex-wrap items-center gap-2 border-t pt-6">
        <Button type="submit" disabled={isPending}>
          {isPending ? "Saving..." : "Save FAQ"}
        </Button>
        <Button
          type="button"
          variant="outline"
          render={<Link href="/admin/faqs" />}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
