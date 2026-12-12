"use client";

import Link from "next/link";
import { useActionState } from "react";

import {
  savePortfolioProject,
  type AdminFormState,
} from "@/app/(admin)/admin/actions/content";
import ImageUploadField from "@/components/admin/ImageUploadField";
import { FormError, FormField } from "@/components/admin/FormBits";
import { Button } from "@/components/admin/ui/button";
import { Checkbox } from "@/components/admin/ui/checkbox";
import { Input } from "@/components/admin/ui/input";
import { Label } from "@/components/admin/ui/label";

const initialState: AdminFormState = { status: "idle", message: "" };

const categories = [
  { key: "design", label: "Design" },
  { key: "motion", label: "Motion" },
  { key: "web", label: "Web dev" },
  { key: "ai", label: "AI tools" },
];

type PortfolioFormProps = {
  defaultValues?: {
    id: number;
    title: string;
    slug: string;
    subtitle: string | null;
    year: string | null;
    image: string;
    imageKey: string | null;
    tags: string[];
    filterCategory: string[];
    category: string | null;
    homeOrder: number | null;
    gridOrder: number | null;
    published: boolean;
  };
};

export default function PortfolioForm({ defaultValues }: PortfolioFormProps) {
  const [state, formAction, isPending] = useActionState(
    savePortfolioProject,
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

      <div className="grid gap-6 sm:grid-cols-2">
        <FormField
          label="Subtitle"
          htmlFor="subtitle"
          error={state.fieldErrors?.subtitle?.[0]}
        >
          <Input
            id="subtitle"
            name="subtitle"
            defaultValue={defaultValues?.subtitle ?? ""}
            maxLength={200}
            placeholder="Branding 2019"
            aria-invalid={Boolean(state.fieldErrors?.subtitle) || undefined}
          />
        </FormField>

        <FormField
          label="Year"
          htmlFor="year"
          error={state.fieldErrors?.year?.[0]}
        >
          <Input
            id="year"
            name="year"
            defaultValue={defaultValues?.year ?? ""}
            maxLength={20}
            placeholder="2025"
            aria-invalid={Boolean(state.fieldErrors?.year) || undefined}
          />
        </FormField>
      </div>

      <ImageUploadField
        defaultImage={defaultValues?.image}
        defaultImageKey={defaultValues?.imageKey}
      />

      <div className="grid gap-6 sm:grid-cols-2">
        <FormField
          label="Tags"
          htmlFor="tagsText"
          error={state.fieldErrors?.tagsText?.[0]}
          hint="Comma-separated, shown on portfolio cards."
        >
          <Input
            id="tagsText"
            name="tagsText"
            defaultValue={defaultValues?.tags.join(", ")}
            maxLength={1000}
            placeholder="Branding, Web Design"
            aria-invalid={Boolean(state.fieldErrors?.tagsText) || undefined}
          />
        </FormField>

        <FormField
          label="Category label"
          htmlFor="category"
          error={state.fieldErrors?.category?.[0]}
        >
          <Input
            id="category"
            name="category"
            defaultValue={defaultValues?.category ?? ""}
            maxLength={100}
            placeholder="Photography"
            aria-invalid={Boolean(state.fieldErrors?.category) || undefined}
          />
        </FormField>
      </div>

      <div className="grid gap-2">
        <Label>Filter categories</Label>
        <div className="flex flex-wrap gap-x-5 gap-y-3 pt-1">
          {categories.map((category) => (
            <Label
              key={category.key}
              className="flex items-center gap-2 font-normal"
            >
              <Checkbox
                name="filterCategory"
                value={category.key}
                defaultChecked={defaultValues?.filterCategory.includes(
                  category.key,
                )}
              />
              {category.label}
            </Label>
          ))}
        </div>
        {state.fieldErrors?.filterCategory ? (
          <p className="text-xs font-medium text-destructive" role="alert">
            {state.fieldErrors.filterCategory[0]}
          </p>
        ) : null}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <FormField
          label="Home order"
          htmlFor="homeOrder"
          error={state.fieldErrors?.homeOrder?.[0]}
          hint="Leave empty to hide it from the home page."
        >
          <Input
            id="homeOrder"
            type="number"
            name="homeOrder"
            defaultValue={defaultValues?.homeOrder ?? ""}
            min={1}
            max={1000}
            aria-invalid={Boolean(state.fieldErrors?.homeOrder) || undefined}
          />
        </FormField>

        <FormField
          label="Grid order"
          htmlFor="gridOrder"
          error={state.fieldErrors?.gridOrder?.[0]}
          hint="Leave empty to hide it from /portfolio."
        >
          <Input
            id="gridOrder"
            type="number"
            name="gridOrder"
            defaultValue={defaultValues?.gridOrder ?? ""}
            min={1}
            max={1000}
            aria-invalid={Boolean(state.fieldErrors?.gridOrder) || undefined}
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
          {isPending ? "Saving..." : "Save project"}
        </Button>
        <Button
          type="button"
          variant="outline"
          render={<Link href="/admin/portfolio" />}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
