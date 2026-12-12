"use client";

import Link from "next/link";
import { useActionState } from "react";

import {
  saveService,
  type AdminFormState,
} from "@/app/(admin)/admin/actions/content";
import ImageUploadField from "@/components/admin/ImageUploadField";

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
          {state.fieldErrors?.slug && (
            <small className="form-error">{state.fieldErrors.slug[0]}</small>
          )}
        </label>
      </div>

      <label className="admin-field">
        <span>Description</span>
        <textarea
          name="description"
          defaultValue={defaultValues?.description}
          maxLength={3000}
          required
        />
        {state.fieldErrors?.description && (
          <small className="form-error">
            {state.fieldErrors.description[0]}
          </small>
        )}
      </label>

      <ImageUploadField
        defaultImage={defaultValues?.image}
        defaultImageKey={defaultValues?.imageKey}
      />

      <div className="admin-grid-2">
        <label className="admin-field">
          <span>Sort order</span>
          <input
            type="number"
            name="sortOrder"
            defaultValue={defaultValues?.sortOrder ?? 0}
            min={0}
            max={100000}
          />
        </label>

        <label className="admin-check" style={{ alignSelf: "end" }}>
          <input
            type="checkbox"
            name="published"
            defaultChecked={defaultValues?.published ?? true}
          />
          Published
        </label>
      </div>

      <div className="admin-form-actions">
        <button type="submit" className="admin-btn" disabled={isPending}>
          {isPending ? "Saving..." : "Save service"}
        </button>
        <Link href="/admin/services" className="admin-btn-secondary">
          Cancel
        </Link>
      </div>
    </form>
  );
}
