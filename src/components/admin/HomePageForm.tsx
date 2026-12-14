"use client";

import { useActionState, useEffect, useMemo, useState } from "react";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  BriefcaseBusinessIcon,
  ImageIcon,
  ImagesIcon,
  InfoIcon,
  LightbulbIcon,
  LoaderCircleIcon,
  PlusIcon,
  RotateCcwIcon,
  SaveIcon,
  SparklesIcon,
  TrashIcon,
} from "lucide-react";

import {
  saveHomePageContent,
  type AdminFormState,
} from "@/app/(admin)/admin/actions/content";
import ImageUploadField from "@/components/admin/ImageUploadField";
import {
  FormError,
  FormGroup,
  FormSection,
  TextareaField,
  TextField,
  type FormErrorLink,
} from "@/components/admin/FormBits";
import { Button } from "@/components/admin/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/admin/ui/card";
import { cn } from "cn";
import type {
  HeroGalleryItem,
  HomeFeature,
  HomePageContent,
} from "@/types/site-content";

const initialState: AdminFormState = { status: "idle", message: "" };

const MAX_HERO_IMAGES = 12;
const MAX_FEATURES = 4;

type HomeValues = {
  heroTitle: string;
  heroDescription: string;
  heroPrimaryLabel: string;
  heroPrimaryHref: string;
  heroSecondaryLabel: string;
  heroSecondaryHref: string;
  aboutIntro: string;
  aboutCtaLabel: string;
  aboutCtaHref: string;
  servicesLabel: string;
  servicesCtaLabel: string;
  servicesCtaHref: string;
  portfolioTitle: string;
  portfolioCtaLabel: string;
  portfolioCtaHref: string;
};

const FIELD_TARGETS: Record<string, { label: string; targetId: string }> = {
  heroTitle: { label: "Hero title", targetId: "hero-title" },
  heroDescription: { label: "Hero description", targetId: "hero-description" },
  heroPrimaryLabel: { label: "Primary button label", targetId: "hero-primary-label" },
  heroPrimaryHref: { label: "Primary button link", targetId: "hero-primary-href" },
  heroSecondaryLabel: {
    label: "Secondary button label",
    targetId: "hero-secondary-label",
  },
  heroSecondaryHref: {
    label: "Secondary button link",
    targetId: "hero-secondary-href",
  },
  aboutIntro: { label: "About intro", targetId: "about-intro" },
  aboutCtaLabel: { label: "About button label", targetId: "about-cta-label" },
  aboutCtaHref: { label: "About button link", targetId: "about-cta-href" },
  aboutFeaturesText: { label: "About features", targetId: "about-features" },
  servicesLabel: { label: "Services label", targetId: "services-label" },
  servicesCtaLabel: {
    label: "Services button label",
    targetId: "services-cta-label",
  },
  servicesCtaHref: {
    label: "Services button link",
    targetId: "services-cta-href",
  },
  portfolioTitle: { label: "Portfolio title", targetId: "portfolio-title" },
  portfolioCtaLabel: {
    label: "Portfolio button label",
    targetId: "portfolio-cta-label",
  },
  portfolioCtaHref: {
    label: "Portfolio button link",
    targetId: "portfolio-cta-href",
  },
  heroGalleryText: { label: "Hero gallery", targetId: "hero-gallery" },
};

function valuesFrom(defaultValues: HomePageContent): HomeValues {
  return {
    heroTitle: defaultValues.heroTitle,
    heroDescription: defaultValues.heroDescription,
    heroPrimaryLabel: defaultValues.heroPrimaryLabel,
    heroPrimaryHref: defaultValues.heroPrimaryHref,
    heroSecondaryLabel: defaultValues.heroSecondaryLabel,
    heroSecondaryHref: defaultValues.heroSecondaryHref,
    aboutIntro: defaultValues.aboutIntro,
    aboutCtaLabel: defaultValues.aboutCtaLabel,
    aboutCtaHref: defaultValues.aboutCtaHref,
    servicesLabel: defaultValues.servicesLabel,
    servicesCtaLabel: defaultValues.servicesCtaLabel,
    servicesCtaHref: defaultValues.servicesCtaHref,
    portfolioTitle: defaultValues.portfolioTitle,
    portfolioCtaLabel: defaultValues.portfolioCtaLabel,
    portfolioCtaHref: defaultValues.portfolioCtaHref,
  };
}

function PreviewLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-0.5">
      <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="line-clamp-2 text-xs text-foreground/80">
        {value || "Nothing yet"}
      </p>
    </div>
  );
}

function HomePreview({ values }: { values: HomeValues }) {
  return (
    <Card className="sticky top-36 gap-0 overflow-hidden py-0">
      <div className="bg-neutral-950 p-5 text-white">
        <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/40">
          Hero preview
        </p>
        <h3 className="mt-3 text-xl font-semibold leading-tight">
          {values.heroTitle || "Hero title"}
        </h3>
        <p className="mt-2 max-h-28 overflow-hidden whitespace-pre-line text-xs leading-relaxed text-white/60">
          {values.heroDescription || "Hero description"}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="rounded-full bg-white px-3 py-1 text-[11px] font-medium text-black">
            {values.heroPrimaryLabel || "Primary button"}
          </span>
          <span className="rounded-full border border-white/25 px-3 py-1 text-[11px] font-medium text-white/80">
            {values.heroSecondaryLabel || "Secondary button"}
          </span>
        </div>
      </div>
      <CardContent className="grid gap-3 p-4">
        <PreviewLine label="About intro" value={values.aboutIntro} />
        <PreviewLine label="Services label" value={values.servicesLabel} />
        <PreviewLine label="Portfolio title" value={values.portfolioTitle} />
      </CardContent>
    </Card>
  );
}

export default function HomePageForm({
  defaultValues,
}: {
  defaultValues: HomePageContent;
}) {
  const [state, formAction, isPending] = useActionState(
    saveHomePageContent,
    initialState,
  );
  const [values, setValues] = useState<HomeValues>(() =>
    valuesFrom(defaultValues),
  );
  const [heroGallery, setHeroGallery] = useState<HeroGalleryItem[]>(() =>
    defaultValues.heroGallery.map((item) => ({ ...item })),
  );
  const [features, setFeatures] = useState<HomeFeature[]>(() =>
    defaultValues.aboutFeatures.map((item) => ({ ...item })),
  );
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    if (state.status === "error") {
      document
        .getElementById("form-errors")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [state.status]);

  useEffect(() => {
    if (!dirty || isPending) return;

    function warnBeforeLeaving(event: BeforeUnloadEvent) {
      event.preventDefault();
      event.returnValue = "";
    }

    window.addEventListener("beforeunload", warnBeforeLeaving);
    return () => window.removeEventListener("beforeunload", warnBeforeLeaving);
  }, [dirty, isPending]);

  const errorLinks = useMemo<FormErrorLink[]>(() => {
    return Object.entries(state.fieldErrors ?? {}).flatMap(
      ([key, messages]) => {
        const target = FIELD_TARGETS[key];
        const message = messages?.[0];
        return target && message ? [{ ...target, message }] : [];
      },
    );
  }, [state.fieldErrors]);

  const galleryPayload = heroGallery.filter((item) => item.src.trim());
  const featuresPayload = features.filter(
    (item) => item.image.trim() || item.title.trim() || item.description.trim(),
  );
  const incompleteFeature = featuresPayload.some(
    (item) => !item.image.trim() || !item.title.trim() || !item.description.trim(),
  );

  function setValue<K extends keyof HomeValues>(key: K, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  function updateHeroItem(index: number, patch: Partial<HeroGalleryItem>) {
    setHeroGallery((current) =>
      current.map((item, itemIndex) =>
        itemIndex === index ? { ...item, ...patch } : item,
      ),
    );
    setDirty(true);
  }

  function moveHeroItem(index: number, direction: -1 | 1) {
    setHeroGallery((current) => {
      const target = index + direction;
      if (target < 0 || target >= current.length) return current;
      const next = [...current];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
    setDirty(true);
  }

  function removeHeroItem(index: number) {
    setHeroGallery((current) =>
      current.filter((_, itemIndex) => itemIndex !== index),
    );
    setDirty(true);
  }

  function addHeroItem() {
    setHeroGallery((current) =>
      current.length >= MAX_HERO_IMAGES
        ? current
        : [...current, { src: "", alt: "", href: "/portfolio" }],
    );
    setDirty(true);
  }

  function updateFeature(index: number, patch: Partial<HomeFeature>) {
    setFeatures((current) =>
      current.map((item, itemIndex) =>
        itemIndex === index ? { ...item, ...patch } : item,
      ),
    );
    setDirty(true);
  }

  function moveFeature(index: number, direction: -1 | 1) {
    setFeatures((current) => {
      const target = index + direction;
      if (target < 0 || target >= current.length) return current;
      const next = [...current];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
    setDirty(true);
  }

  function removeFeature(index: number) {
    setFeatures((current) =>
      current.filter((_, itemIndex) => itemIndex !== index),
    );
    setDirty(true);
  }

  function addFeature() {
    setFeatures((current) =>
      current.length >= MAX_FEATURES
        ? current
        : [...current, { title: "", description: "", image: "" }],
    );
    setDirty(true);
  }

  function discardChanges() {
    setValues(valuesFrom(defaultValues));
    setHeroGallery(defaultValues.heroGallery.map((item) => ({ ...item })));
    setFeatures(defaultValues.aboutFeatures.map((item) => ({ ...item })));
    setDirty(false);
  }

  return (
    <>
      {state.status === "error" ? (
        <FormError message={state.message} links={errorLinks} />
      ) : null}

      <form
        action={formAction}
        id="home-page-form"
        className="grid gap-0"
        onChange={() => setDirty(true)}
      >
        <input
          type="hidden"
          name="heroGalleryText"
          value={JSON.stringify(galleryPayload)}
        />
        <input
          type="hidden"
          name="aboutFeaturesText"
          value={JSON.stringify(featuresPayload)}
        />

        <div className="sticky top-[3.75rem] z-30 mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-background/95 p-3 shadow-lg shadow-black/5 backdrop-blur supports-[backdrop-filter]:bg-background/80">
          <p
            className="flex items-center gap-2 text-xs text-muted-foreground"
            aria-live="polite"
          >
            <span
              className={cn(
                "size-2 rounded-full",
                dirty ? "bg-amber-500" : "bg-emerald-500",
              )}
            />
            {dirty ? "You have unsaved changes" : "Everything is saved"}
          </p>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={discardChanges}
              disabled={!dirty || isPending}
            >
              <RotateCcwIcon />
              Reset
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? (
                <LoaderCircleIcon className="animate-spin" />
              ) : (
                <SaveIcon />
              )}
              {isPending ? "Saving..." : "Save home page"}
            </Button>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
          <div className="grid content-start gap-6">
            <FormSection
              id="hero"
              icon={<SparklesIcon />}
              title="Hero"
              description="The opening section: headline, intro copy, buttons, and the background gallery."
            >
              <div className="grid gap-5">
                <TextField
                  id="hero-title"
                  name="heroTitle"
                  label="Hero title"
                  value={values.heroTitle}
                  onChange={(value) => setValue("heroTitle", value)}
                  error={state.fieldErrors?.heroTitle?.[0]}
                  maxLength={200}
                  placeholder="Astrovia Agency"
                  required
                />

                <TextareaField
                  id="hero-description"
                  name="heroDescription"
                  label="Hero description"
                  value={values.heroDescription}
                  onChange={(value) => setValue("heroDescription", value)}
                  error={state.fieldErrors?.heroDescription?.[0]}
                  hint="Press Enter to control where the text wraps on the home page."
                  maxLength={1000}
                  className="min-h-28"
                  required
                />

                <div className="grid gap-4 md:grid-cols-2">
                  <FormGroup
                    title="Primary button"
                    description="The main call to action."
                  >
                    <TextField
                      id="hero-primary-label"
                      name="heroPrimaryLabel"
                      label="Label"
                      value={values.heroPrimaryLabel}
                      onChange={(value) =>
                        setValue("heroPrimaryLabel", value)
                      }
                      error={state.fieldErrors?.heroPrimaryLabel?.[0]}
                      maxLength={100}
                      required
                    />
                    <TextField
                      id="hero-primary-href"
                      name="heroPrimaryHref"
                      label="Link"
                      value={values.heroPrimaryHref}
                      onChange={(value) => setValue("heroPrimaryHref", value)}
                      error={state.fieldErrors?.heroPrimaryHref?.[0]}
                      maxLength={300}
                      placeholder="/portfolio"
                      required
                    />
                  </FormGroup>

                  <FormGroup
                    title="Secondary button"
                    description="The quieter, supporting action."
                  >
                    <TextField
                      id="hero-secondary-label"
                      name="heroSecondaryLabel"
                      label="Label"
                      value={values.heroSecondaryLabel}
                      onChange={(value) =>
                        setValue("heroSecondaryLabel", value)
                      }
                      error={state.fieldErrors?.heroSecondaryLabel?.[0]}
                      maxLength={100}
                      required
                    />
                    <TextField
                      id="hero-secondary-href"
                      name="heroSecondaryHref"
                      label="Link"
                      value={values.heroSecondaryHref}
                      onChange={(value) =>
                        setValue("heroSecondaryHref", value)
                      }
                      error={state.fieldErrors?.heroSecondaryHref?.[0]}
                      maxLength={300}
                      placeholder="/contact"
                      required
                    />
                  </FormGroup>
                </div>

                <div id="hero-gallery" className="grid scroll-mt-24 gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-muted/20 p-4">
                    <div className="flex items-start gap-3">
                      <span className="grid size-9 place-items-center rounded-2xl bg-background text-muted-foreground ring-1 ring-foreground/5">
                        <ImageIcon className="size-4" />
                      </span>
                      <div>
                        <p className="text-sm font-medium">Background gallery</p>
                        <p className="text-xs text-muted-foreground">
                          {galleryPayload.length} of {MAX_HERO_IMAGES} images.
                          The first image is the main background.
                        </p>
                      </div>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={addHeroItem}
                      disabled={heroGallery.length >= MAX_HERO_IMAGES}
                    >
                      <PlusIcon />
                      Add image
                    </Button>
                  </div>

                  {state.fieldErrors?.heroGalleryText?.[0] ? (
                    <p
                      className="text-xs font-medium text-destructive"
                      role="alert"
                    >
                      {state.fieldErrors.heroGalleryText[0]}
                    </p>
                  ) : null}

                  <div className="grid gap-4 2xl:grid-cols-2">
                    {heroGallery.map((item, index) => (
                      <div
                        key={index}
                        className="grid content-start gap-3 rounded-2xl border bg-background p-3 shadow-sm"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="grid size-7 place-items-center rounded-full bg-muted text-xs font-medium">
                              {index + 1}
                            </span>
                            <p className="text-sm font-medium">
                              Image {index + 1}
                            </p>
                          </div>
                          <div className="flex items-center gap-0.5">
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon-sm"
                              onClick={() => moveHeroItem(index, -1)}
                              disabled={index === 0}
                              aria-label={`Move hero image ${index + 1} up`}
                            >
                              <ArrowUpIcon />
                            </Button>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon-sm"
                              onClick={() => moveHeroItem(index, 1)}
                              disabled={index === heroGallery.length - 1}
                              aria-label={`Move hero image ${index + 1} down`}
                            >
                              <ArrowDownIcon />
                            </Button>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon-sm"
                              onClick={() => removeHeroItem(index)}
                              aria-label={`Remove hero image ${index + 1}`}
                            >
                              <TrashIcon />
                            </Button>
                          </div>
                        </div>

                        <ImageUploadField
                          label="Photo"
                          name={`hero-image-${index}`}
                          value={item.src}
                          onChange={(src) => updateHeroItem(index, { src })}
                        />

                        <div className="grid gap-3 sm:grid-cols-2 2xl:grid-cols-1">
                          <TextField
                            id={`hero-alt-${index}`}
                            label="Alt text"
                            value={item.alt}
                            onChange={(value) =>
                              updateHeroItem(index, { alt: value })
                            }
                            maxLength={200}
                            placeholder="Describe the image"
                          />
                          <TextField
                            id={`hero-href-${index}`}
                            label="Link"
                            value={item.href}
                            onChange={(value) =>
                              updateHeroItem(index, { href: value })
                            }
                            maxLength={300}
                            placeholder="/portfolio/project-slug"
                          />
                        </div>
                      </div>
                    ))}

                    {heroGallery.length === 0 ? (
                      <p className="rounded-2xl border border-dashed p-6 text-sm text-muted-foreground">
                        No images yet. The hero will render without a gallery.
                      </p>
                    ) : null}
                  </div>

                  {heroGallery.some((item) => !item.src.trim()) ? (
                    <p className="text-xs text-muted-foreground">
                      Images without a photo are ignored when you save.
                    </p>
                  ) : null}
                </div>
              </div>
            </FormSection>

            <FormSection
              id="about"
              icon={<InfoIcon />}
              title="About"
              description="The intro statement, button, and feature cards below the hero."
            >
              <div className="grid gap-5">
                <TextareaField
                  id="about-intro"
                  name="aboutIntro"
                  label="About intro"
                  value={values.aboutIntro}
                  onChange={(value) => setValue("aboutIntro", value)}
                  error={state.fieldErrors?.aboutIntro?.[0]}
                  maxLength={600}
                  className="min-h-28"
                  required
                />

                <div className="grid gap-4 md:grid-cols-2">
                  <TextField
                    id="about-cta-label"
                    name="aboutCtaLabel"
                    label="Button label"
                    value={values.aboutCtaLabel}
                    onChange={(value) => setValue("aboutCtaLabel", value)}
                    error={state.fieldErrors?.aboutCtaLabel?.[0]}
                    maxLength={100}
                    required
                  />
                  <TextField
                    id="about-cta-href"
                    name="aboutCtaHref"
                    label="Button link"
                    value={values.aboutCtaHref}
                    onChange={(value) => setValue("aboutCtaHref", value)}
                    error={state.fieldErrors?.aboutCtaHref?.[0]}
                    maxLength={300}
                    placeholder="/about-us"
                    required
                  />
                </div>

                <div id="about-features" className="grid scroll-mt-24 gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-muted/20 p-4">
                    <div>
                      <p className="text-sm font-medium">Feature cards</p>
                      <p className="text-xs text-muted-foreground">
                        {featuresPayload.length} of {MAX_FEATURES} cards. Each
                        card needs a photo, title, and description.
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={addFeature}
                      disabled={features.length >= MAX_FEATURES}
                    >
                      <PlusIcon />
                      Add feature
                    </Button>
                  </div>

                  {state.fieldErrors?.aboutFeaturesText?.[0] ? (
                    <p
                      className="text-xs font-medium text-destructive"
                      role="alert"
                    >
                      {state.fieldErrors.aboutFeaturesText[0]}
                    </p>
                  ) : null}

                  {incompleteFeature ? (
                    <p className="text-xs font-medium text-destructive">
                      One or more feature cards are incomplete. Add the missing
                      photo, title, or description, or remove the card.
                    </p>
                  ) : null}

                  <div className="grid gap-4 2xl:grid-cols-2">
                    {features.map((feature, index) => (
                      <div
                        key={index}
                        className={cn(
                          "grid content-start gap-3 rounded-2xl border bg-background p-3 shadow-sm",
                          incompleteFeature &&
                            (!feature.image.trim() ||
                              !feature.title.trim() ||
                              !feature.description.trim())
                            ? "border-destructive/40"
                            : undefined,
                        )}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="grid size-7 place-items-center rounded-full bg-muted text-xs font-medium">
                              {index + 1}
                            </span>
                            <p className="text-sm font-medium">
                              Feature {index + 1}
                            </p>
                          </div>
                          <div className="flex items-center gap-0.5">
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon-sm"
                              onClick={() => moveFeature(index, -1)}
                              disabled={index === 0}
                              aria-label={`Move feature ${index + 1} up`}
                            >
                              <ArrowUpIcon />
                            </Button>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon-sm"
                              onClick={() => moveFeature(index, 1)}
                              disabled={index === features.length - 1}
                              aria-label={`Move feature ${index + 1} down`}
                            >
                              <ArrowDownIcon />
                            </Button>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon-sm"
                              onClick={() => removeFeature(index)}
                              aria-label={`Remove feature ${index + 1}`}
                            >
                              <TrashIcon />
                            </Button>
                          </div>
                        </div>

                        <ImageUploadField
                          label="Photo"
                          name={`feature-image-${index}`}
                          value={feature.image}
                          onChange={(src) => updateFeature(index, { image: src })}
                        />

                        <TextField
                          id={`feature-title-${index}`}
                          label="Title"
                          value={feature.title}
                          onChange={(value) =>
                            updateFeature(index, { title: value })
                          }
                          maxLength={140}
                          required
                        />
                        <TextareaField
                          id={`feature-description-${index}`}
                          label="Description"
                          value={feature.description}
                          onChange={(value) =>
                            updateFeature(index, { description: value })
                          }
                          maxLength={1000}
                          required
                        />
                      </div>
                    ))}
                  </div>

                  {featuresPayload.length === 0 ? (
                    <p className="rounded-2xl border border-dashed p-6 text-sm text-muted-foreground">
                      No feature cards yet. The about section will show the
                      intro only.
                    </p>
                  ) : null}
                </div>
              </div>
            </FormSection>

            <FormSection
              id="services"
              icon={<BriefcaseBusinessIcon />}
              title="Services section"
              description="The label and call to action above the services list."
            >
              <div className="grid gap-5">
                <TextField
                  id="services-label"
                  name="servicesLabel"
                  label="Section label"
                  value={values.servicesLabel}
                  onChange={(value) => setValue("servicesLabel", value)}
                  error={state.fieldErrors?.servicesLabel?.[0]}
                  maxLength={100}
                  required
                />
                <div className="grid gap-4 md:grid-cols-2">
                  <TextField
                    id="services-cta-label"
                    name="servicesCtaLabel"
                    label="Button label"
                    value={values.servicesCtaLabel}
                    onChange={(value) => setValue("servicesCtaLabel", value)}
                    error={state.fieldErrors?.servicesCtaLabel?.[0]}
                    maxLength={100}
                    required
                  />
                  <TextField
                    id="services-cta-href"
                    name="servicesCtaHref"
                    label="Button link"
                    value={values.servicesCtaHref}
                    onChange={(value) => setValue("servicesCtaHref", value)}
                    error={state.fieldErrors?.servicesCtaHref?.[0]}
                    maxLength={300}
                    placeholder="/services"
                    required
                  />
                </div>
              </div>
            </FormSection>

            <FormSection
              id="portfolio"
              icon={<ImagesIcon />}
              title="Portfolio section"
              description="The heading and call to action above the selected work."
            >
              <div className="grid gap-5">
                <TextareaField
                  id="portfolio-title"
                  name="portfolioTitle"
                  label="Section title"
                  value={values.portfolioTitle}
                  onChange={(value) => setValue("portfolioTitle", value)}
                  error={state.fieldErrors?.portfolioTitle?.[0]}
                  maxLength={600}
                  className="min-h-24"
                  required
                />
                <div className="grid gap-4 md:grid-cols-2">
                  <TextField
                    id="portfolio-cta-label"
                    name="portfolioCtaLabel"
                    label="Button label"
                    value={values.portfolioCtaLabel}
                    onChange={(value) => setValue("portfolioCtaLabel", value)}
                    error={state.fieldErrors?.portfolioCtaLabel?.[0]}
                    maxLength={100}
                    required
                  />
                  <TextField
                    id="portfolio-cta-href"
                    name="portfolioCtaHref"
                    label="Button link"
                    value={values.portfolioCtaHref}
                    onChange={(value) => setValue("portfolioCtaHref", value)}
                    error={state.fieldErrors?.portfolioCtaHref?.[0]}
                    maxLength={300}
                    placeholder="/portfolio"
                    required
                  />
                </div>
              </div>
            </FormSection>
          </div>

          <aside className="hidden content-start gap-4 xl:grid">
            <HomePreview values={values} />
            <Card className="gap-3 py-4">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-sm">
                  <LightbulbIcon className="size-4 text-amber-500" />
                  Quick tips
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-2 text-xs text-muted-foreground">
                <p>Use line breaks in the description to control the wrap.</p>
                <p>Use the arrows to reorder images and feature cards.</p>
                <p>Empty gallery images are ignored when you save.</p>
              </CardContent>
            </Card>
          </aside>
        </div>
      </form>
    </>
  );
}
