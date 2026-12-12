"use client";

import Link from "next/link";
import { useActionState } from "react";

import {
  saveTeamMember,
  type AdminFormState,
} from "@/app/(admin)/admin/actions/content";
import ImageUploadField from "@/components/admin/ImageUploadField";
import type { TeamDetailItem, TeamSkill } from "@/types/team-dt";

const initialState: AdminFormState = { status: "idle", message: "" };

type TeamFormProps = {
  defaultValues?: {
    id: number;
    name: string;
    slug: string;
    role: string;
    image: string;
    imageKey: string | null;
    phone: string;
    email: string;
    description: string;
    details: TeamDetailItem[];
    experience: string[];
    skills: TeamSkill[];
    sortOrder: number;
    published: boolean;
  };
};

function detailsText(details: TeamDetailItem[]) {
  return details.map((item) => `${item.label}: ${item.value}`).join("\n");
}

function skillsText(skills: TeamSkill[]) {
  return skills.map((skill) => `${skill.title}: ${skill.value}`).join("\n");
}

export default function TeamForm({ defaultValues }: TeamFormProps) {
  const [state, formAction, isPending] = useActionState(
    saveTeamMember,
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
          <span>Name</span>
          <input
            name="name"
            defaultValue={defaultValues?.name}
            maxLength={140}
            required
          />
          {state.fieldErrors?.name && (
            <small className="form-error">{state.fieldErrors.name[0]}</small>
          )}
        </label>

        <label className="admin-field">
          <span>Role</span>
          <input
            name="role"
            defaultValue={defaultValues?.role}
            maxLength={140}
            required
          />
          {state.fieldErrors?.role && (
            <small className="form-error">{state.fieldErrors.role[0]}</small>
          )}
        </label>
      </div>

      <div className="admin-grid-2">
        <label className="admin-field">
          <span>Slug</span>
          <input
            name="slug"
            defaultValue={defaultValues?.slug}
            maxLength={140}
            placeholder="Generated from the name when empty"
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

      <div className="admin-grid-2">
        <label className="admin-field">
          <span>Phone</span>
          <input
            name="phone"
            defaultValue={defaultValues?.phone}
            maxLength={60}
            required
          />
          {state.fieldErrors?.phone && (
            <small className="form-error">{state.fieldErrors.phone[0]}</small>
          )}
        </label>

        <label className="admin-field">
          <span>Email</span>
          <input
            type="email"
            name="email"
            defaultValue={defaultValues?.email}
            maxLength={200}
            required
          />
          {state.fieldErrors?.email && (
            <small className="form-error">{state.fieldErrors.email[0]}</small>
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

      <label className="admin-field">
        <span>Details</span>
        <textarea
          name="detailsText"
          defaultValue={
            defaultValues ? detailsText(defaultValues.details) : undefined
          }
          placeholder={"Location: Germany\nPosition: Founder & CEO"}
        />
        <small>One label: value pair per line.</small>
      </label>

      <label className="admin-field">
        <span>Experience</span>
        <textarea
          name="experienceText"
          defaultValue={defaultValues?.experience.join("\n")}
          placeholder={"Creative Director at Artify Studio (2020-2024)"}
        />
        <small>One item per line.</small>
      </label>

      <label className="admin-field">
        <span>Skills</span>
        <textarea
          name="skillsText"
          defaultValue={
            defaultValues ? skillsText(defaultValues.skills) : undefined
          }
          placeholder={"UX Design: 75\nAPI Development: 82"}
        />
        <small>One skill: percentage pair per line.</small>
      </label>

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
          {isPending ? "Saving..." : "Save team member"}
        </button>
        <Link href="/admin/team" className="admin-btn-secondary">
          Cancel
        </Link>
      </div>
    </form>
  );
}
