"use client";

import Link from "next/link";
import { useActionState, useState } from "react";

import {
  saveTeamMember,
  type AdminFormState,
} from "@/app/(admin)/admin/actions/content";
import ImageUploadField from "@/components/admin/ImageUploadField";
import { FormError, FormField } from "@/components/admin/FormBits";
import { Button } from "@/components/admin/ui/button";
import { Input } from "@/components/admin/ui/input";
import { Label } from "@/components/admin/ui/label";
import { Switch } from "@/components/admin/ui/switch";
import { Textarea } from "@/components/admin/ui/textarea";
import type { TeamDetailItem } from "@/types/team-dt";

const initialState: AdminFormState = { status: "idle", message: "" };

type TeamFormProps = {
  defaultValues?: {
    id: number;
    name: string;
    role: string;
    image: string;
    imageKey: string | null;
    description: string;
    details: TeamDetailItem[];
    skills: string[];
    sortOrder: number;
    published: boolean;
  };
};

const excludedDetailLabels = new Set([
  "location",
  "based in",
  "phone",
  "phone number",
  "email",
  "experience",
]);

function detailsText(details: TeamDetailItem[]) {
  return details
    .filter((item) => !excludedDetailLabels.has(item.label.trim().toLowerCase()))
    .map((item) => `${item.label}: ${item.value}`)
    .join("\n");
}

export default function TeamForm({ defaultValues }: TeamFormProps) {
  const [state, formAction, isPending] = useActionState(
    saveTeamMember,
    initialState,
  );
  const [published, setPublished] = useState(defaultValues?.published ?? true);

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
          label="Name"
          htmlFor="name"
          error={state.fieldErrors?.name?.[0]}
        >
          <Input
            id="name"
            name="name"
            defaultValue={defaultValues?.name}
            maxLength={140}
            required
            aria-invalid={Boolean(state.fieldErrors?.name) || undefined}
          />
        </FormField>

        <FormField
          label="Role"
          htmlFor="role"
          error={state.fieldErrors?.role?.[0]}
        >
          <Input
            id="role"
            name="role"
            defaultValue={defaultValues?.role}
            maxLength={140}
            required
            aria-invalid={Boolean(state.fieldErrors?.role) || undefined}
          />
        </FormField>
      </div>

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

      <FormField
        label="Details"
        htmlFor="detailsText"
        error={state.fieldErrors?.detailsText?.[0]}
        hint="One label: value pair per line."
      >
        <Textarea
          id="detailsText"
          name="detailsText"
          defaultValue={
            defaultValues ? detailsText(defaultValues.details) : undefined
          }
          placeholder={"Qualification: Bachelor's degree\nLanguages: Arabic, English"}
          className="min-h-28"
          aria-invalid={Boolean(state.fieldErrors?.detailsText) || undefined}
        />
      </FormField>

      <FormField
        label="Skill tags"
        htmlFor="skillsText"
        error={state.fieldErrors?.skillsText?.[0]}
        hint="One skill per line."
      >
        <Textarea
          id="skillsText"
          name="skillsText"
          defaultValue={defaultValues?.skills.join("\n")}
          placeholder={"React\nNext.js\nNode.js"}
          className="min-h-28"
          aria-invalid={Boolean(state.fieldErrors?.skillsText) || undefined}
        />
      </FormField>

      <Label className="flex w-fit items-center gap-3 font-normal">
        <Switch
          id="published"
          name="published"
          checked={published}
          onCheckedChange={setPublished}
        />
        Published
      </Label>

      <div className="flex flex-wrap items-center gap-2 border-t pt-6">
        <Button type="submit" disabled={isPending}>
          {isPending ? "Saving..." : "Save team member"}
        </Button>
        <Button
          type="button"
          variant="outline"
          render={<Link href="/admin/team" />}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
