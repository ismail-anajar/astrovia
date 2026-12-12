"use client";

import Link from "next/link";
import { useActionState } from "react";

import {
  saveService,
  type AdminFormState,
} from "@/app/(admin)/admin/actions/content";
import ImageUploadField from "@/components/admin/ImageUploadField";
import { FormError, FormField } from "@/components/admin/FormBits";
import { Button } from "@/components/admin/ui/button";
import { Checkbox } from "@/components/admin/ui/checkbox";
import { Input } from "@/components/admin/ui/input";
import { Label } from "@/components/admin/ui/label";
import { Textarea } from "@/components/admin/ui/textarea";

const initialState: AdminFormState = { status: "idle", message: "" };

type ServiceFormProps = {
  defaultValues?: {
    id: number;
    title: string;
    slug: string;
    description: string;
    image: string | null;
    imageKey: string | null;
    sortOrder: number;
    published: boolean;
  };
};

export default function ServiceForm({ defaultValues }: ServiceFormProps) {
  const [state, formAction, isPending] = useActionState(
    saveService,
    initialState,
  );

  return (
    <form action={formAction} className="grid max-w-3xl gap-6">
      {defaultValues?.id ? (
        <input type="hidden" name="id" value={defaultValues.id} />
      ) : null}

      {state.status === "error" ? (
        <FormError message={state.message} />
      ) : null}

      <div className="grid gap-6 sm:grid-cols-2">
        <FormField
          label="Title"
          htmlFor="title"
          error={state.fieldErrors?.title?.[0]}
        >
          <Input
            id="title"
            name="title"
            defaultValue={defaultValues?.title}
            maxLength={140}
            required
            aria-invalid={Boolean(state.fieldErrors?.title) || undefined}
          />
        </FormField>

        <FormField
          label="Slug"
          htmlFor="slug"
          error={state.fieldErrors?.slug?.[0]}
          hint="Generated from the title when empty."
        >
          <Input
            id="slug"
            name="slug"
            defaultValue={defaultValues?.slug}
            maxLength={140}
            aria-invalid={Boolean(state.fieldErrors?.slug) || undefined}
          />
        </FormField>
      </div>

      <FormField
        label="Description"
        htmlFor="description"
        error={state.fieldErrors?.description?.[0]}
      >
        <Textarea
          id="description"
          name="description"
          defaultValue={defaultValues?.description}
          maxLength={3000}
          required
          className="min-h-32"
          aria-invalid={Boolean(state.fieldErrors?.description) || undefined}
        />
      </FormField>

      <ImageUploadField
        defaultImage={defaultValues?.image}
        defaultImageKey={defaultValues?.imageKey}
      />

      <div className="grid gap-6 sm:grid-cols-2">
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

        <div className="flex items-end pb-1">
          <Label className="flex items-center gap-2 font-normal">
            <Checkbox
              id="published"
              name="published"
              defaultChecked={defaultValues?.published ?? true}
            />
            Published
          </Label>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t pt-6">
        <Button type="submit" disabled={isPending}>
          {isPending ? "Saving..." : "Save service"}
        </Button>
        <Button
          type="button"
          variant="outline"
          render={<Link href="/admin/services" />}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
