"use client";

import Link from "next/link";
import { useActionState } from "react";

import {
  savePortfolioProject,
  type AdminFormState,
} from "@/app/(admin)/admin/actions/content";
import ImageUploadField from "@/components/admin/ImageUploadField";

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
    <form action={formAction} className="admin-form">
      {defaultValues?.id && (
        <input type="hidden" name="id" value={defaultValues.id} />
      )}

      {state.status === "error" && (
        <p className="admin-alert admin-alert-error" role="alert">
          {state.message}
        </p>
      )}

      <div className="admin-grid-2">
        <label className="admin-field">
          <span>Title</span>
          <input
            name="title"
            defaultValue={defaultValues?.title}
            maxLength={140}
            required
          />
          {state.fieldErrors?.title && (
            <small className="form-error">{state.fieldErrors.title[0]}</small>
          )}
        </label>

        <label className="admin-field">
          <span>Slug</span>
          <input
            name="slug"
            defaultValue={defaultValues?.slug}
            maxLength={140}
            placeholder="Generated from the title when empty"
          />
        </label>
      </div>

      <div className="admin-grid-2">
        <label className="admin-field">
          <span>Subtitle</span>
          <input
            name="subtitle"
            defaultValue={defaultValues?.subtitle ?? ""}
            maxLength={200}
            placeholder="Branding 2019"
          />
        </label>

        <label className="admin-field">
          <span>Year</span>
          <input
            name="year"
            defaultValue={defaultValues?.year ?? ""}
            maxLength={20}
            placeholder="2025"
          />
        </label>
      </div>

      <ImageUploadField
        defaultImage={defaultValues?.image}
        defaultImageKey={defaultValues?.imageKey}
      />

      <div className="admin-grid-2">
        <label className="admin-field">
          <span>Tags</span>
          <input
            name="tagsText"
            defaultValue={defaultValues?.tags.join(", ")}
            maxLength={1000}
            placeholder="Branding, Web Design"
          />
          <small>Comma-separated, shown on portfolio cards.</small>
        </label>

        <label className="admin-field">
          <span>Category label</span>
          <input
            name="category"
            defaultValue={defaultValues?.category ?? ""}
            maxLength={100}
            placeholder="Photography"
          />
        </label>
      </div>

      <div className="admin-field">
        <span>Filter categories</span>
        <div className="admin-checks">
          {categories.map((category) => (
            <label key={category.key} className="admin-check">
              <input
                type="checkbox"
                name="filterCategory"
                value={category.key}
                defaultChecked={defaultValues?.filterCategory.includes(
                  category.key,
                )}
              />
              {category.label}
            </label>
          ))}
        </div>
      </div>

      <div className="admin-grid-2">
        <label className="admin-field">
          <span>Home order</span>
          <input
            type="number"
            name="homeOrder"
            defaultValue={defaultValues?.homeOrder ?? ""}
            min={1}
            max={1000}
            placeholder="Empty hides it from the home page"
          />
        </label>

        <label className="admin-field">
          <span>Grid order</span>
          <input
            type="number"
            name="gridOrder"
            defaultValue={defaultValues?.gridOrder ?? ""}
            min={1}
            max={1000}
            placeholder="Empty hides it from /portfolio"
          />
        </label>
      </div>

      <label className="admin-check">
        <input
          type="checkbox"
          name="published"
          defaultChecked={defaultValues?.published ?? true}
        />
        Published
      </label>

      <div className="admin-form-actions">
        <button type="submit" className="admin-btn" disabled={isPending}>
          {isPending ? "Saving..." : "Save project"}
        </button>
        <Link href="/admin/portfolio" className="admin-btn-secondary">
          Cancel
        </Link>
      </div>
    </form>
  );
}
