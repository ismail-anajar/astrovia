"use client";

import Link from "next/link";
import { useActionState, useState } from "react";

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
import { Textarea } from "@/components/admin/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/admin/ui/tabs";
import type { PortfolioProject } from "@/types/portfolio-project-dt";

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
    detail?: PortfolioProject | null;
  };
};

export default function PortfolioForm({ defaultValues }: PortfolioFormProps) {
  const [state, formAction, isPending] = useActionState(
    savePortfolioProject,
    initialState,
  );
  const detail = defaultValues?.detail;
  const [client, setClient] = useState(detail?.client ?? defaultValues?.title ?? "");
  const [location, setLocation] = useState(detail?.location ?? "");
  const [accent, setAccent] = useState(detail?.accent ?? "#ff3b3b");
  const [summary, setSummary] = useState(detail?.summary ?? defaultValues?.subtitle ?? "");
  const [description, setDescription] = useState(
    (detail?.description?.length ? detail.description : ["", "", ""])
      .slice(0, 3),
  );
  const [services, setServices] = useState(
    (detail?.services ?? defaultValues?.tags ?? []).join("\n"),
  );
  const [deliverables, setDeliverables] = useState(
    (detail?.deliverables ?? []).join("\n"),
  );
  const [filterCategory, setFilterCategory] = useState<string[]>(
    defaultValues?.filterCategory ?? [],
  );
  const [galleryImages, setGalleryImages] = useState(() =>
    Array.from({ length: 18 }, (_, index) =>
      detail?.gallery?.[index]?.src ?? "",
    ),
  );
  function setGalleryImage(index: number, src: string) {
    setGalleryImages((current) =>
      current.map((image, imageIndex) =>
        imageIndex === index ? src : image,
      ),
    );
  }
  const detailPayload = JSON.stringify({
    title: defaultValues?.title ?? "",
    client,
    category: defaultValues?.category ?? "",
    filters: filterCategory,
    year: defaultValues?.year ?? "",
    location,
    accent,
    summary,
    description: description.map((item) => item.trim()).filter(Boolean),
    services: services.split(/\r?\n|,/).map((item) => item.trim()).filter(Boolean),
    deliverables: deliverables
      .split(/\r?\n|,/)
      .map((item) => item.trim())
      .filter(Boolean),
    cover: detail?.cover ?? {
      src: defaultValues?.image ?? "",
      width: 1600,
      height: 1000,
      alt: defaultValues?.title ?? "",
    },
    gallery: galleryImages
      .map((src) => src.trim())
      .filter(Boolean)
      .map((src, index) => {
        const existingImage = detail?.gallery.find(
          (image) => image.src === src,
        );

        return {
          src,
          width: existingImage?.width ?? 1600,
          height: existingImage?.height ?? 1000,
          alt:
            existingImage?.alt ??
            `${defaultValues?.title ?? "Portfolio"} image ${index + 1}`,
          ...(existingImage?.caption
            ? { caption: existingImage.caption }
            : {}),
        };
      }),
  });

  return (
    <form id="portfolio-form" action={formAction} className="grid w-full max-w-none gap-6">
      {defaultValues?.id ? (
        <input type="hidden" name="id" value={defaultValues.id} />
      ) : null}
      <input type="hidden" name="detail" value={detailPayload} />

      {state.status === "error" ? (
        <FormError message={state.message} />
      ) : null}

      <section className="grid gap-5 rounded-2xl border bg-card p-5">
        <div className="grid gap-1.5">
          <span className="text-sm font-semibold">Project basics</span>
          <span className="text-xs text-muted-foreground">
            Title, URL, subtitle, year, and cover image.
          </span>
        </div>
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
      </section>

      <section className="grid gap-5 rounded-2xl border bg-card p-5">
        <div className="grid gap-1.5">
          <span className="text-sm font-semibold">Listing settings</span>
        </div>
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
                checked={filterCategory.includes(category.key)}
                onCheckedChange={(checked) =>
                  setFilterCategory((current) =>
                    checked
                      ? [...current.filter((item) => item !== category.key), category.key]
                      : current.filter((item) => item !== category.key),
                  )
                }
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

        <Tabs defaultValue="detail" className="gap-5">
          <TabsList variant="line" className="w-full justify-start">
            <TabsTrigger value="detail" className="flex-none px-3">
              Case study
            </TabsTrigger>
            <TabsTrigger value="gallery" className="flex-none px-3">
              Gallery
            </TabsTrigger>
          </TabsList>

          <TabsContent value="detail" className="grid gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField label="Client" htmlFor="client">
                <Input
                  id="client"
                  value={client}
                  onChange={(event) => setClient(event.target.value)}
                  maxLength={140}
                />
              </FormField>
              <FormField label="Location" htmlFor="location">
                <Input
                  id="location"
                  value={location}
                  onChange={(event) => setLocation(event.target.value)}
                  maxLength={140}
                />
              </FormField>
            </div>
            <div className="grid gap-5 sm:grid-cols-[180px_minmax(0,1fr)]">
              <FormField label="Accent color" htmlFor="accent">
                <Input
                  id="accent"
                  type="color"
                  value={accent}
                  onChange={(event) => setAccent(event.target.value)}
                />
              </FormField>
              <FormField label="Summary" htmlFor="summary">
                <Textarea
                  id="summary"
                  value={summary}
                  onChange={(event) => setSummary(event.target.value)}
                  maxLength={1000}
                  className="min-h-20"
                />
              </FormField>
            </div>
            <div className="grid gap-4">
              {[0, 1, 2].map((index) => (
                <FormField
                  key={index}
                  label={`Story paragraph ${index + 1}`}
                  htmlFor={`description-${index}`}
                >
                  <Textarea
                    id={`description-${index}`}
                    value={description[index] ?? ""}
                    onChange={(event) =>
                      setDescription((current) =>
                        current.map((item, itemIndex) =>
                          itemIndex === index ? event.target.value : item,
                        ),
                      )
                    }
                    maxLength={3000}
                    className="min-h-24"
                  />
                </FormField>
              ))}
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField
                label="Services"
                htmlFor="services"
                hint="One service per line."
              >
                <Textarea
                  id="services"
                  value={services}
                  onChange={(event) => setServices(event.target.value)}
                  maxLength={4000}
                  className="min-h-28"
                />
              </FormField>
              <FormField
                label="Deliverables"
                htmlFor="deliverables"
                hint="One deliverable per line."
              >
                <Textarea
                  id="deliverables"
                  value={deliverables}
                  onChange={(event) => setDeliverables(event.target.value)}
                  maxLength={4000}
                  className="min-h-28"
                />
              </FormField>
            </div>
          </TabsContent>

          <TabsContent value="gallery" className="grid gap-4">
            <div className="flex items-end justify-between gap-3">
              <div className="grid gap-1">
                <span className="text-sm font-medium">Project gallery</span>
                <span className="text-xs text-muted-foreground">
                  The first uploaded image is featured. Empty slots are hidden.
                </span>
              </div>
              <span className="text-xs tabular-nums text-muted-foreground">
                {galleryImages.filter(Boolean).length}/18
              </span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {galleryImages.map((image, index) => (
                <ImageUploadField
                  key={index}
                  label={`Gallery ${index + 1}`}
                  value={image}
                  onChange={(src) => setGalleryImage(index, src)}
                />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </section>

      <section className="grid gap-5 rounded-2xl border bg-card p-5">
        <div className="grid gap-1.5">
          <span className="text-sm font-semibold">Placement and visibility</span>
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
      </section>

      <Label className="flex w-fit items-center gap-2 font-normal">
        <Checkbox
          id="published"
          name="published"
          defaultChecked={defaultValues?.published ?? true}
        />
        Published
      </Label>

      <div className="sticky bottom-0 z-10 flex flex-wrap items-center gap-2 border-t bg-card py-4">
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
