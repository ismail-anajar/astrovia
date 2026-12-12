"use client";

import Link from "next/link";
import { useActionState } from "react";

import {
  saveFaq,
  type AdminFormState,
} from "@/app/(admin)/admin/actions/content";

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
    <form action={formAction} className="admin-form">
      {defaultValues?.id && (
        <input type="hidden" name="id" value={defaultValues.id} />
      )}

      {state.status === "error" && (
        <p className="admin-alert admin-alert-error" role="alert">
          {state.message}
        </p>
      )}

      <label className="admin-field">
        <span>Question</span>
        <input
          name="question"
          defaultValue={defaultValues?.question}
          maxLength={500}
          required
        />
        {state.fieldErrors?.question && (
          <small className="form-error">{state.fieldErrors.question[0]}</small>
        )}
      </label>

      <label className="admin-field">
        <span>Answer</span>
        <textarea
          name="answer"
          defaultValue={defaultValues?.answer}
          maxLength={5000}
          required
        />
        {state.fieldErrors?.answer && (
          <small className="form-error">{state.fieldErrors.answer[0]}</small>
        )}
      </label>

      <div className="admin-grid-2">
        <label className="admin-field">
          <span>Slug</span>
          <input
            name="slug"
            defaultValue={defaultValues?.slug}
            maxLength={140}
            placeholder="Generated from the question when empty"
          />
        </label>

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
          {isPending ? "Saving..." : "Save FAQ"}
        </button>
        <Link href="/admin/faqs" className="admin-btn-secondary">
          Cancel
        </Link>
      </div>
    </form>
  );
}
