"use client";

import Link from "next/link";
import { useActionState, useEffect, useState } from "react";

import { cn } from "cn";
import {
  LoaderCircleIcon,
  SaveIcon,
} from "lucide-react";

import {
  saveService,
  type AdminFormState,
} from "@/app/(admin)/admin/actions/content";
import ImageUploadField from "@/components/admin/ImageUploadField";
import ServiceDetailFields from "@/components/admin/ServiceDetailFields";
import { FormError, FormField } from "@/components/admin/FormBits";
import { Badge } from "@/components/admin/ui/badge";
import { Button } from "@/components/admin/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/admin/ui/card";
import { Input } from "@/components/admin/ui/input";
import { Progress } from "@/components/admin/ui/progress";
import { Switch } from "@/components/admin/ui/switch";
import { Textarea } from "@/components/admin/ui/textarea";
import { getServiceProgress } from "@/lib/service-detail-progress";
import type { ServiceDetailContent } from "@/types/service-detail-dt";

const initialState: AdminFormState = { status: "idle", message: "" };

type ServiceFormProps = {
  defaultValues: {
    id?: number;
    title?: string;
    slug?: string;
    description?: string;
    image?: string | null;
    imageKey?: string | null;
    sortOrder?: number;
    published?: boolean;
    detail: ServiceDetailContent;
  };
};

function slugify(value: string): string {
  return (
    value
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 120) || ""
  );
}

function SaveStatus({
  dirty,
  isNew,
}: {
  dirty: boolean;
  isNew: boolean;
}) {
  return (
    <span className="flex min-w-0 items-center gap-2 text-xs" aria-live="polite">
      <span
        className={cn(
          "size-1.5 shrink-0 rounded-full",
          dirty ? "bg-amber-500" : "bg-emerald-500",
        )}
        aria-hidden="true"
      />
      <span
        className={cn(
          "truncate",
          dirty
            ? "font-medium text-amber-700 dark:text-amber-400"
            : "text-muted-foreground",
        )}
      >
        {dirty
          ? "Unsaved changes"
          : isNew
            ? "Ready to create"
            : "All changes saved"}
      </span>
    </span>
  );
}

export default function ServiceForm({ defaultValues }: ServiceFormProps) {
  const [state, formAction, isPending] = useActionState(
    saveService,
    initialState,
  );

  const [title, setTitle] = useState(defaultValues.title ?? "");
  const [slug, setSlug] = useState(defaultValues.slug ?? "");
  const [slugEdited, setSlugEdited] = useState(Boolean(defaultValues.slug));
  const [description, setDescription] = useState(
    defaultValues.description ?? "",
  );
  const [cover, setCover] = useState({
    src: defaultValues.image ?? "",
    key: defaultValues.imageKey ?? "",
  });
  const [sortOrder, setSortOrder] = useState(
    String(defaultValues.sortOrder ?? 0),
  );
  const [published, setPublished] = useState(defaultValues.published ?? true);
  const [detail, setDetail] = useState(defaultValues.detail);

  const [initialSnapshot] = useState(() =>
    JSON.stringify({
      title: defaultValues.title ?? "",
      slug: defaultValues.slug ?? "",
      description: defaultValues.description ?? "",
      cover: {
        src: defaultValues.image ?? "",
        key: defaultValues.imageKey ?? "",
      },
      sortOrder: String(defaultValues.sortOrder ?? 0),
      published: defaultValues.published ?? true,
      detail: defaultValues.detail,
    }),
  );

  const progress = getServiceProgress({
    title,
    description,
    hasCover: Boolean(cover.src),
    detail,
  });

  const dirty =
    JSON.stringify({
      title,
      slug,
      description,
      cover,
      sortOrder,
      published,
      detail,
    }) !== initialSnapshot;

  const isNew = !defaultValues.id;

  useEffect(() => {
    if (!dirty) return;

    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [dirty]);

  function handleTitleChange(next: string) {
    setTitle(next);
    if (!slugEdited) setSlug(slugify(next));
  }

  function useTitleForSlug() {
    setSlugEdited(false);
    setSlug(slugify(title));
  }

  return (
    <form id="service-form" action={formAction} className="grid gap-6">
      {defaultValues.id ? (
        <input type="hidden" name="id" value={defaultValues.id} />
      ) : null}
      <input type="hidden" name="detail" value={JSON.stringify(detail)} />
      <input type="hidden" name="image" value={cover.src} />
      <input type="hidden" name="imageKey" value={cover.key} />

      {state.status === "error" ? (
        <FormError message={state.message} />
      ) : null}

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px] 2xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="grid min-w-0 content-start gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Service basics</CardTitle>
              <CardDescription>
                The name, URL, and short description used across the site.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-5">
              <FormField
                label="Service title"
                htmlFor="title"
                error={state.fieldErrors?.title?.[0]}
              >
                <Input
                  id="title"
                  name="title"
                  value={title}
                  onChange={(event) => handleTitleChange(event.target.value)}
                  maxLength={140}
                  required
                  placeholder="e.g. Branding"
                  className="text-base font-medium"
                  aria-invalid={
                    Boolean(state.fieldErrors?.title) || undefined
                  }
                />
              </FormField>

              <div className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_140px]">
                <FormField
                  label="URL slug"
                  htmlFor="slug"
                  error={state.fieldErrors?.slug?.[0]}
                  hint={
                    <span className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                      <span>
                        {slugEdited
                          ? "Used in the public URL."
                          : "Auto-generated from the title."}
                      </span>
                      {isNew && slugEdited && title.trim() ? (
                        <button
                          type="button"
                          onClick={useTitleForSlug}
                          className="font-medium text-primary hover:underline"
                        >
                          Use title
                        </button>
                      ) : null}
                    </span>
                  }
                >
                  <div className="flex items-stretch">
                    <span className="inline-flex h-8 select-none items-center rounded-l-2xl bg-muted px-2.5 text-xs text-muted-foreground">
                      /services/
                    </span>
                    <Input
                      id="slug"
                      name="slug"
                      value={slug}
                      onChange={(event) => {
                        setSlugEdited(true);
                        setSlug(event.target.value);
                      }}
                      maxLength={140}
                      placeholder="branding"
                      className="rounded-l-none"
                      aria-invalid={
                        Boolean(state.fieldErrors?.slug) || undefined
                      }
                    />
                  </div>
                </FormField>

                <FormField
                  label="Sort order"
                  htmlFor="sortOrder"
                  error={state.fieldErrors?.sortOrder?.[0]}
                  hint="Lower numbers appear first."
                >
                  <Input
                    id="sortOrder"
                    type="number"
                    name="sortOrder"
                    value={sortOrder}
                    onChange={(event) => setSortOrder(event.target.value)}
                    min={0}
                    max={100000}
                    aria-invalid={
                      Boolean(state.fieldErrors?.sortOrder) || undefined
                    }
                  />
                </FormField>
              </div>

              <FormField
                label="Short description"
                htmlFor="description"
                error={state.fieldErrors?.description?.[0]}
                hint={
                  <span className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                    <span>
                      Shown on the services grid and in search results.
                    </span>
                    <span
                      className={cn(
                        "tabular-nums",
                        description.length > 2800 &&
                          "font-medium text-amber-600 dark:text-amber-400",
                      )}
                    >
                      {description.length}/3000
                    </span>
                  </span>
                }
              >
                <Textarea
                  id="description"
                  name="description"
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  maxLength={3000}
                  required
                  className="min-h-28"
                  placeholder="One or two sentences shown on the services grid and in search results."
                  aria-invalid={
                    Boolean(state.fieldErrors?.description) || undefined
                  }
                />
              </FormField>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="grid gap-1.5">
                  <CardTitle>Detail page</CardTitle>
                  <CardDescription>
                    Shape each section. Sections with no content are hidden on
                    the public page.
                  </CardDescription>
                </div>
                <Badge variant="outline" className="shrink-0">
                  {progress.completed} of {progress.total} ready
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <ServiceDetailFields
                value={detail}
                onChange={setDetail}
                serviceTitle={title}
                serviceDescription={description}
                slug={slug}
              />
            </CardContent>
          </Card>
        </div>

        <aside className="grid min-w-0 content-start gap-6 xl:sticky xl:top-6 xl:self-start">
          <Card size="sm">
            <CardHeader>
              <div className="flex items-start justify-between gap-3">
                <div className="grid gap-1.5">
                  <CardTitle>Publishing</CardTitle>
                  <CardDescription>
                    Control who can see this service.
                  </CardDescription>
                </div>
                <Badge
                  variant="outline"
                  className={cn(
                    "shrink-0 gap-1.5 border-transparent bg-muted text-muted-foreground",
                    published &&
                      "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
                  )}
                >
                  <span
                    className={cn(
                      "size-1.5 rounded-full",
                      published ? "bg-emerald-500" : "bg-muted-foreground/40",
                    )}
                    aria-hidden="true"
                  />
                  {published ? "Live" : "Draft"}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="flex items-center justify-between gap-4 rounded-2xl border bg-muted/20 p-3">
                <div className="grid gap-0.5">
                  <span
                    id="published-label"
                    className="text-sm font-medium"
                  >
                    Published
                  </span>
                  <p className="text-xs text-muted-foreground">
                    Show this service on the public site.
                  </p>
                </div>
                <Switch
                  id="published"
                  name="published"
                  checked={published}
                  onCheckedChange={setPublished}
                  aria-labelledby="published-label"
                />
              </div>

              <div className="grid gap-2">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium">Page coverage</span>
                  <span className="tabular-nums text-muted-foreground">
                    {progress.completed}/{progress.total}
                  </span>
                </div>
                <Progress
                  value={progress.percent}
                  aria-label={`Page coverage ${progress.percent}%`}
                />
                <p className="text-xs text-muted-foreground">
                  Optional sections can stay empty. Aim for the essentials
                  first.
                </p>
              </div>

              <div className="grid gap-2 border-t pt-4">
                <SaveStatus dirty={dirty} isNew={isNew} />
                <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
                  <Button type="submit" disabled={isPending}>
                    {isPending ? (
                      <LoaderCircleIcon className="animate-spin" />
                    ) : (
                      <SaveIcon />
                    )}
                    {isPending ? "Saving..." : "Save service"}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    nativeButton={false}
                    render={<Link href="/admin/services" />}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card size="sm">
            <CardHeader>
              <CardTitle>Cover image</CardTitle>
              <CardDescription>
                Shown on the services grid and used as the hero fallback. A 16:9
                image works best.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ImageUploadField
                label="Upload cover"
                value={cover.src}
                valueKey={cover.key}
                onChange={(src, key) => setCover({ src, key })}
              />
            </CardContent>
          </Card>
        </aside>
      </div>

      <div className="sticky bottom-0 z-30 flex items-center justify-between gap-3 border-t bg-background/95 px-1 py-3 backdrop-blur xl:hidden">
        <SaveStatus dirty={dirty} isNew={isNew} />
        <Button type="submit" size="sm" disabled={isPending}>
          {isPending ? (
            <LoaderCircleIcon className="animate-spin" />
          ) : (
            <SaveIcon />
          )}
          {isPending ? "Saving..." : "Save service"}
        </Button>
      </div>
    </form>
  );
}
