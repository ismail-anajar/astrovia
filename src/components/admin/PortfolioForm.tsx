"use client";

import Link from "next/link";
import {
  useActionState,
  useRef,
  useState,
  type DragEvent,
} from "react";

import { cn } from "cn";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  FileTextIcon,
  GripVerticalIcon,
  ImagesIcon,
} from "lucide-react";

import {
  savePortfolioProject,
  type AdminFormState,
} from "@/app/(admin)/admin/actions/content";
import ImageUploadField from "@/components/admin/ImageUploadField";
import RichTextEditor from "@/components/admin/RichTextEditor";
import { FormError, FormField } from "@/components/admin/FormBits";
import { Button } from "@/components/admin/ui/button";
import { Input } from "@/components/admin/ui/input";
import { Label } from "@/components/admin/ui/label";
import { Switch } from "@/components/admin/ui/switch";
import { Textarea } from "@/components/admin/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/admin/ui/tabs";
import { richTextIsEmpty, toRichTextHtml } from "@/lib/rich-text";
import type { PortfolioProject } from "@/types/portfolio-project-dt";

const initialState: AdminFormState = { status: "idle", message: "" };

type FilterOption = {
  key: string;
  label: string;
};

type GalleryImageDraft = {
  key: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
};

type PortfolioFormProps = {
  filterOptions?: FilterOption[];
  defaultValues?: {
    id: number;
    title: string;
    slug: string;
    subtitle: string | null;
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

export default function PortfolioForm({
  filterOptions = [],
  defaultValues,
}: PortfolioFormProps) {
  const [state, formAction, isPending] = useActionState(
    savePortfolioProject,
    initialState,
  );
  const detail = defaultValues?.detail;
  const [title, setTitle] = useState(defaultValues?.title ?? "");
  const [category, setCategory] = useState(defaultValues?.category ?? "");
  const [client, setClient] = useState(detail?.client ?? defaultValues?.title ?? "");
  const [accent, setAccent] = useState(detail?.accent ?? "#ff3b3b");
  const [summary, setSummary] = useState(() =>
    toRichTextHtml(detail?.summary ?? defaultValues?.subtitle ?? ""),
  );
  const [services, setServices] = useState(
    (detail?.services ?? defaultValues?.tags ?? []).join("\n"),
  );
  const [filterCategory, setFilterCategory] = useState<string[]>(() => {
    const initialFilters = detail?.filters?.length
      ? detail.filters
      : defaultValues?.filterCategory ?? [];
    const validKeys = new Set(filterOptions.map((option) => option.key));

    return Array.from(new Set(initialFilters)).filter((key) =>
      validKeys.has(key),
    );
  });
  const [published, setPublished] = useState(defaultValues?.published ?? true);
  const [draggingGalleryIndex, setDraggingGalleryIndex] = useState<
    number | null
  >(null);
  const [galleryDropIndex, setGalleryDropIndex] = useState<number | null>(
    null,
  );
  const galleryKeyRef = useRef(detail?.gallery?.length ?? 0);
  const [galleryImages, setGalleryImages] = useState<GalleryImageDraft[]>(() =>
    (detail?.gallery ?? [])
      .filter((image) => image.src.trim().length > 0)
      .map((image, index) => ({
        ...image,
        key: `gallery-${index}`,
      })),
  );
  const galleryImageCount = galleryImages.filter(
    (image) => image.src.trim().length > 0,
  ).length;

  function updateGalleryImage(index: number, src: string) {
    setGalleryImages((current) =>
      current.map((image, imageIndex) =>
        imageIndex === index ? { ...image, src } : image,
      ),
    );
  }

  function appendGalleryImage(src: string) {
    const trimmed = src.trim();
    if (!trimmed) return;

    const key = `gallery-${galleryKeyRef.current++}`;
    setGalleryImages((current) => [
      ...current,
      {
        key,
        src: trimmed,
        width: 1600,
        height: 1000,
        alt: "",
      },
    ]);
  }

  function removeGalleryImage(index: number) {
    setGalleryImages((current) =>
      current.filter((_, imageIndex) => imageIndex !== index),
    );
  }

  function moveGalleryImage(index: number, direction: -1 | 1) {
    setGalleryImages((current) => {
      const target = index + direction;
      if (target < 0 || target >= current.length) return current;

      const next = [...current];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }

  function reorderGalleryImage(fromIndex: number, toIndex: number) {
    if (fromIndex === toIndex) return;

    setGalleryImages((current) => {
      if (
        fromIndex < 0 ||
        fromIndex >= current.length ||
        toIndex < 0 ||
        toIndex >= current.length
      ) {
        return current;
      }

      const next = [...current];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
  }

  function handleGalleryDragStart(
    event: DragEvent<HTMLButtonElement>,
    index: number,
  ) {
    const card = event.currentTarget.closest<HTMLElement>(
      "[data-gallery-card]",
    );
    if (card) {
      event.dataTransfer.setDragImage(card, 24, 24);
    }
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", String(index));
    setDraggingGalleryIndex(index);
    setGalleryDropIndex(index);
  }

  function handleGalleryDragOver(
    event: DragEvent<HTMLDivElement>,
    index: number,
  ) {
    if (draggingGalleryIndex === null) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    if (galleryDropIndex !== index) {
      setGalleryDropIndex(index);
    }
  }

  function handleGalleryDrop(event: DragEvent<HTMLDivElement>, index: number) {
    if (draggingGalleryIndex === null) return;
    event.preventDefault();
    reorderGalleryImage(draggingGalleryIndex, index);
    setDraggingGalleryIndex(null);
    setGalleryDropIndex(null);
  }

  function handleGalleryDragEnd() {
    setDraggingGalleryIndex(null);
    setGalleryDropIndex(null);
  }

  const detailPayload = JSON.stringify({
    title,
    client,
    category,
    filters: filterCategory,
    accent,
    summary: richTextIsEmpty(summary) ? "" : summary,
    services: services.split(/\r?\n|,/).map((item) => item.trim()).filter(Boolean),
    cover: detail?.cover ?? {
      src: defaultValues?.image ?? "",
      width: 1600,
      height: 1000,
      alt: defaultValues?.title ?? "",
    },
    gallery: galleryImages
      .filter((image) => image.src.trim().length > 0)
      .map((image, index) => ({
        src: image.src,
        width: image.width || 1600,
        height: image.height || 1000,
        alt:
          image.alt.trim() ||
          `${title.trim() || defaultValues?.title || "Portfolio"} image ${index + 1}`,
        ...(image.caption ? { caption: image.caption } : {}),
      })),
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
            Title, URL, subtitle, and cover image.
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
            value={title}
            onChange={(event) => setTitle(event.target.value)}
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
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            maxLength={100}
            placeholder="Photography"
            aria-invalid={Boolean(state.fieldErrors?.category) || undefined}
          />
        </FormField>
      </div>

      <div className="grid gap-2">
        <div className="grid gap-0.5">
          <Label>Filter categories</Label>
          <span className="text-xs text-muted-foreground">
            Categories come from your services.
          </span>
        </div>
        {filterOptions.length > 0 ? (
          <div className="grid gap-3 pt-1 sm:grid-cols-2">
            {filterOptions.map((option) => (
              <div
                key={option.key}
                className="flex items-center justify-between gap-3 rounded-xl border bg-background px-3 py-2.5"
              >
                <Label
                  htmlFor={`filter-category-${option.key}`}
                  className="font-normal"
                >
                  {option.label}
                </Label>
                <Switch
                  id={`filter-category-${option.key}`}
                  name="filterCategory"
                  value={option.key}
                  checked={filterCategory.includes(option.key)}
                  onCheckedChange={(checked) =>
                    setFilterCategory((current) =>
                      checked
                        ? [...current.filter((item) => item !== option.key), option.key]
                        : current.filter((item) => item !== option.key),
                    )
                  }
                />
              </div>
            ))}
          </div>
        ) : (
          <p className="pt-1 text-xs text-muted-foreground">
            No services yet. Add a service to use it as a filter category.
          </p>
        )}
        {state.fieldErrors?.filterCategory ? (
          <p className="text-xs font-medium text-destructive" role="alert">
            {state.fieldErrors.filterCategory[0]}
          </p>
        ) : null}
      </div>
      </section>

      <section className="grid gap-5 rounded-2xl border bg-card p-5">
        <div className="grid gap-1.5">
          <span className="text-sm font-semibold">Case study and gallery</span>
          <span className="text-xs text-muted-foreground">
            Content shown on the project page. Gallery images have no fixed
            limit.
          </span>
        </div>

        <Tabs defaultValue="detail" className="gap-5">
          <TabsList className="grid h-auto! w-full grid-cols-2 gap-1.5 rounded-2xl bg-muted p-1.5">
            <TabsTrigger
              value="detail"
              className="h-auto! gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold data-active:bg-background data-active:text-foreground data-active:shadow-sm data-active:ring-1 data-active:ring-border"
            >
              <FileTextIcon />
              Case study
            </TabsTrigger>
            <TabsTrigger
              value="gallery"
              className="h-auto! gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold data-active:bg-background data-active:text-foreground data-active:shadow-sm data-active:ring-1 data-active:ring-border"
            >
              <ImagesIcon />
              Gallery
              <span
                aria-hidden="true"
                className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-semibold leading-none text-primary tabular-nums"
              >
                {galleryImageCount}
              </span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="detail" className="grid gap-5">
            <div className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_220px]">
              <FormField label="Client" htmlFor="client">
                <Input
                  id="client"
                  value={client}
                  onChange={(event) => setClient(event.target.value)}
                  maxLength={140}
                />
              </FormField>
              <FormField label="Accent color" htmlFor="accent">
                <div className="flex items-center gap-3">
                  <Input
                    id="accent"
                    type="color"
                    value={accent}
                    onChange={(event) => setAccent(event.target.value)}
                    className="h-9 w-14 shrink-0 cursor-pointer p-1"
                  />
                  <span className="font-mono text-xs uppercase text-muted-foreground">
                    {accent}
                  </span>
                </div>
              </FormField>
            </div>
            <FormField
              label="Summary"
              htmlFor="summary"
              hint="Rich text: bold, lists, headings, and links are supported."
            >
              <RichTextEditor
                id="summary"
                value={summary}
                onChange={setSummary}
                ariaLabel="Summary"
              />
            </FormField>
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
          </TabsContent>

          <TabsContent value="gallery" className="grid gap-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div className="grid gap-1">
                <span className="text-sm font-medium">Project gallery</span>
                <span className="text-xs text-muted-foreground">
                  Upload as many images as you like. Drag a card by its handle,
                  or use the arrows, to change the order; the gallery follows
                  this order.
                </span>
              </div>
              <span className="rounded-full border bg-background px-2.5 py-1 text-xs font-medium tabular-nums text-muted-foreground">
                {galleryImageCount}{" "}
                {galleryImageCount === 1 ? "image" : "images"}
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {galleryImages.map((image, index) => (
                <div
                  key={image.key}
                  data-gallery-card
                  onDragOver={(event) => handleGalleryDragOver(event, index)}
                  onDrop={(event) => handleGalleryDrop(event, index)}
                  className={cn(
                    "rounded-2xl border bg-background/60 p-3 transition-[border-color,box-shadow,opacity]",
                    draggingGalleryIndex === index && "opacity-50",
                    galleryDropIndex === index &&
                      draggingGalleryIndex !== null &&
                      draggingGalleryIndex !== index &&
                      "border-primary ring-2 ring-primary/25",
                  )}
                >
                  <ImageUploadField
                    label={`Gallery ${index + 1}`}
                    name={`gallery-${index}`}
                    value={image.src}
                    onChange={(src) => updateGalleryImage(index, src)}
                    onRemove={() => removeGalleryImage(index)}
                    leadingAction={
                      <button
                        type="button"
                        draggable
                        onDragStart={(event) =>
                          handleGalleryDragStart(event, index)
                        }
                        onDragEnd={handleGalleryDragEnd}
                        aria-label={`Drag gallery image ${index + 1} to reorder`}
                        title="Drag to reorder"
                        className="inline-flex size-7 shrink-0 cursor-grab items-center justify-center rounded-2xl border border-border bg-background text-muted-foreground outline-none transition-all hover:bg-muted hover:text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 active:cursor-grabbing"
                      >
                        <GripVerticalIcon className="size-4" />
                      </button>
                    }
                    headerActions={
                      <div className="flex items-center gap-1">
                        <Button
                          type="button"
                          size="icon-sm"
                          variant="outline"
                          onClick={() => moveGalleryImage(index, -1)}
                          disabled={index === 0}
                          aria-label={`Move gallery image ${index + 1} earlier`}
                        >
                          <ArrowLeftIcon />
                        </Button>
                        <Button
                          type="button"
                          size="icon-sm"
                          variant="outline"
                          onClick={() => moveGalleryImage(index, 1)}
                          disabled={index === galleryImages.length - 1}
                          aria-label={`Move gallery image ${index + 1} later`}
                        >
                          <ArrowRightIcon />
                        </Button>
                      </div>
                    }
                  />
                </div>
              ))}

              <div
                className={
                  galleryImages.length === 0
                    ? "rounded-2xl border bg-background/60 p-3 sm:col-span-2 xl:col-span-3"
                    : "rounded-2xl border bg-background/60 p-3"
                }
              >
                <ImageUploadField
                  label="Add image"
                  name="gallery-new"
                  value=""
                  onChange={(src) => appendGalleryImage(src)}
                />
              </div>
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

      <div className="flex items-center justify-between gap-4 rounded-2xl border bg-muted/20 p-3">
        <div className="grid gap-0.5">
          <Label htmlFor="published" className="font-medium">
            Published
          </Label>
          <p className="text-xs text-muted-foreground">
            Show this project on the public site.
          </p>
        </div>
        <Switch
          id="published"
          name="published"
          checked={published}
          onCheckedChange={setPublished}
        />
      </div>
      </section>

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
