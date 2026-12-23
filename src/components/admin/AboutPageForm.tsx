"use client";

import { useActionState, useEffect, useMemo, useState } from "react";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  ImagesIcon,
  InfoIcon,
  LightbulbIcon,
  LoaderCircleIcon,
  PlusIcon,
  RotateCcwIcon,
  SaveIcon,
  SparklesIcon,
  TrashIcon,
  UsersIcon,
} from "lucide-react";

import {
  saveAboutPageContent,
  type AdminFormState,
} from "@/app/(admin)/admin/actions/content";
import ImageUploadField from "@/components/admin/ImageUploadField";
import {
  FormError,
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
  AboutPageContent,
  AboutPageFeature,
  AboutPageImage,
} from "@/types/site-content";

const initialState: AdminFormState = { status: "idle", message: "" };

const MAX_WORK_IMAGES = 12;
const MAX_TEAM_IMAGES = 12;
const MAX_HISTORY_IMAGES = 8;
const MAX_FEATURES = 4;

type AboutTextValues = {
  heroTitle: string;
  heroLede: string;
  approachEyebrow: string;
  approachTitle: string;
  approachDescription: string;
  approachCapabilitiesText: string;
  teamEyebrow: string;
  teamTitle: string;
  teamCtaLabel: string;
  teamCtaHref: string;
  historyTitle: string;
  historyTitleMobile: string;
  historyCtaLabel: string;
  historyCtaHref: string;
};

const FIELD_TARGETS: Record<string, { label: string; targetId: string }> = {
  heroTitle: { label: "Hero title", targetId: "about-hero-title" },
  heroLede: { label: "Hero description", targetId: "about-hero-lede" },
  approachEyebrow: { label: "Approach eyebrow", targetId: "approach-eyebrow" },
  approachTitle: { label: "Approach title", targetId: "approach-title" },
  approachDescription: {
    label: "Approach description",
    targetId: "approach-description",
  },
  approachCapabilitiesText: {
    label: "Capabilities",
    targetId: "approach-capabilities",
  },
  approachFeaturesText: { label: "Feature cards", targetId: "about-features" },
  workImagesText: { label: "Work strip images", targetId: "about-work-images" },
  teamEyebrow: { label: "Team eyebrow", targetId: "team-eyebrow" },
  teamTitle: { label: "Team title", targetId: "team-title" },
  teamCtaLabel: { label: "Team button label", targetId: "team-cta-label" },
  teamCtaHref: { label: "Team button link", targetId: "team-cta-href" },
  teamImagesText: { label: "Team images", targetId: "about-team-images" },
  historyTitle: { label: "History title", targetId: "history-title" },
  historyTitleMobile: {
    label: "Mobile history title",
    targetId: "history-title-mobile",
  },
  historyCtaLabel: {
    label: "History button label",
    targetId: "history-cta-label",
  },
  historyCtaHref: {
    label: "History button link",
    targetId: "history-cta-href",
  },
  historyImagesText: {
    label: "History images",
    targetId: "about-history-images",
  },
};

function textValuesFrom(content: AboutPageContent): AboutTextValues {
  return {
    heroTitle: content.heroTitle,
    heroLede: content.heroLede,
    approachEyebrow: content.approachEyebrow,
    approachTitle: content.approachTitle,
    approachDescription: content.approachDescription,
    approachCapabilitiesText: content.approachCapabilities.join("\n"),
    teamEyebrow: content.teamEyebrow,
    teamTitle: content.teamTitle,
    teamCtaLabel: content.teamCtaLabel,
    teamCtaHref: content.teamCtaHref,
    historyTitle: content.historyTitle,
    historyTitleMobile: content.historyTitleMobile,
    historyCtaLabel: content.historyCtaLabel,
    historyCtaHref: content.historyCtaHref,
  };
}

function cloneImages(images: AboutPageImage[]): AboutPageImage[] {
  return images.map((image) => ({ ...image }));
}

function cloneFeatures(features: AboutPageFeature[]): AboutPageFeature[] {
  return features.map((feature) => ({ ...feature }));
}

function ImageListEditor({
  id,
  title,
  description,
  images,
  max,
  onChange,
  error,
  hint,
}: {
  id: string;
  title: string;
  description: string;
  images: AboutPageImage[];
  max: number;
  onChange: (updater: (current: AboutPageImage[]) => AboutPageImage[]) => void;
  error?: string;
  hint?: string;
}) {
  function updateImage(index: number, patch: Partial<AboutPageImage>) {
    onChange((current) =>
      current.map((image, imageIndex) =>
        imageIndex === index ? { ...image, ...patch } : image,
      ),
    );
  }

  function moveImage(index: number, direction: -1 | 1) {
    onChange((current) => {
      const target = index + direction;
      if (target < 0 || target >= current.length) return current;
      const next = [...current];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }

  function removeImage(index: number) {
    onChange((current) => current.filter((_, imageIndex) => imageIndex !== index));
  }

  function addImage() {
    onChange((current) =>
      current.length >= max
        ? current
        : [...current, { src: "", alt: "" }],
    );
  }

  const filledCount = images.filter((image) => image.src.trim()).length;

  return (
    <div id={id} className="grid scroll-mt-24 gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-muted/20 p-4">
        <div className="flex items-start gap-3">
          <span className="grid size-9 place-items-center rounded-2xl bg-background text-muted-foreground ring-1 ring-foreground/5">
            <ImagesIcon className="size-4" />
          </span>
          <div>
            <p className="text-sm font-medium">{title}</p>
            <p className="text-xs text-muted-foreground">
              {filledCount} of {max} images. {description}
            </p>
          </div>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={addImage}
          disabled={images.length >= max}
        >
          <PlusIcon />
          Add image
        </Button>
      </div>

      {error ? (
        <p className="text-xs font-medium text-destructive" role="alert">
          {error}
        </p>
      ) : null}
      {hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}

      <div className="grid gap-4 2xl:grid-cols-2">
        {images.map((image, index) => (
          <div
            key={index}
            className="grid content-start gap-3 rounded-2xl border bg-background p-3 shadow-sm"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="grid size-7 place-items-center rounded-full bg-muted text-xs font-medium">
                  {index + 1}
                </span>
                <p className="text-sm font-medium">Image {index + 1}</p>
              </div>
              <div className="flex items-center gap-0.5">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => moveImage(index, -1)}
                  disabled={index === 0}
                  aria-label={`Move image ${index + 1} up`}
                >
                  <ArrowUpIcon />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => moveImage(index, 1)}
                  disabled={index === images.length - 1}
                  aria-label={`Move image ${index + 1} down`}
                >
                  <ArrowDownIcon />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => removeImage(index)}
                  aria-label={`Remove image ${index + 1}`}
                >
                  <TrashIcon />
                </Button>
              </div>
            </div>

            <ImageUploadField
              label="Photo"
              name={`${id}-image-${index}`}
              value={image.src}
              onChange={(src) => updateImage(index, { src })}
            />

            <TextField
              id={`${id}-alt-${index}`}
              label="Alt text"
              value={image.alt}
              onChange={(value) => updateImage(index, { alt: value })}
              maxLength={200}
              placeholder="Describe the image"
            />
          </div>
        ))}

        {images.length === 0 ? (
          <p className="rounded-2xl border border-dashed p-6 text-sm text-muted-foreground">
            No images yet. This section will be hidden on the public page.
          </p>
        ) : null}
      </div>

      {images.some((image) => !image.src.trim()) ? (
        <p className="text-xs text-muted-foreground">
          Images without a photo are ignored when you save.
        </p>
      ) : null}
    </div>
  );
}

function AboutPreview({ values }: { values: AboutTextValues }) {
  return (
    <Card className="sticky top-36 gap-0 overflow-hidden py-0">
      <div className="bg-neutral-950 p-5 text-white">
        <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/40">
          About preview
        </p>
        <h3 className="mt-3 text-xl font-semibold leading-tight">
          {values.heroTitle || "Hero title"}
        </h3>
        <p className="mt-2 max-h-28 overflow-hidden whitespace-pre-line text-xs leading-relaxed text-white/60">
          {values.heroLede || "Hero description"}
        </p>
      </div>
      <CardContent className="grid gap-3 p-4">
        <div className="grid gap-0.5">
          <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
            Approach
          </p>
          <p className="text-xs text-foreground/80">
            {values.approachEyebrow} · {values.approachTitle}
          </p>
        </div>
        <div className="grid gap-0.5">
          <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
            Team
          </p>
          <p className="text-xs text-foreground/80">
            {values.teamEyebrow} · {values.teamTitle}
          </p>
        </div>
        <div className="grid gap-0.5">
          <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
            History
          </p>
          <p className="text-xs text-foreground/80">
            {values.historyTitle.split(/\r?\n/).filter(Boolean).join(" · ") ||
              "History title"}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

export default function AboutPageForm({
  defaultValues,
}: {
  defaultValues: AboutPageContent;
}) {
  const [state, formAction, isPending] = useActionState(
    saveAboutPageContent,
    initialState,
  );
  const [values, setValues] = useState<AboutTextValues>(() =>
    textValuesFrom(defaultValues),
  );
  const [workImages, setWorkImages] = useState<AboutPageImage[]>(() =>
    cloneImages(defaultValues.workImages),
  );
  const [features, setFeatures] = useState<AboutPageFeature[]>(() =>
    cloneFeatures(defaultValues.approachFeatures),
  );
  const [teamImages, setTeamImages] = useState<AboutPageImage[]>(() =>
    cloneImages(defaultValues.teamImages),
  );
  const [historyImages, setHistoryImages] = useState<AboutPageImage[]>(() =>
    cloneImages(defaultValues.historyImages),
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

  const workPayload = workImages.filter((image) => image.src.trim());
  const teamPayload = teamImages.filter((image) => image.src.trim());
  const historyPayload = historyImages.filter((image) => image.src.trim());
  const featuresPayload = features.filter(
    (item) => item.image.trim() || item.title.trim() || item.description.trim(),
  );
  const incompleteFeature = featuresPayload.some(
    (item) =>
      !item.image.trim() || !item.title.trim() || !item.description.trim(),
  );

  function setValue<K extends keyof AboutTextValues>(
    key: K,
    value: AboutTextValues[K],
  ) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  function updateWorkImages(
    updater: (current: AboutPageImage[]) => AboutPageImage[],
  ) {
    setWorkImages(updater);
    setDirty(true);
  }

  function updateTeamImages(
    updater: (current: AboutPageImage[]) => AboutPageImage[],
  ) {
    setTeamImages(updater);
    setDirty(true);
  }

  function updateHistoryImages(
    updater: (current: AboutPageImage[]) => AboutPageImage[],
  ) {
    setHistoryImages(updater);
    setDirty(true);
  }

  function updateFeature(index: number, patch: Partial<AboutPageFeature>) {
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
    setValues(textValuesFrom(defaultValues));
    setWorkImages(cloneImages(defaultValues.workImages));
    setFeatures(cloneFeatures(defaultValues.approachFeatures));
    setTeamImages(cloneImages(defaultValues.teamImages));
    setHistoryImages(cloneImages(defaultValues.historyImages));
    setDirty(false);
  }

  return (
    <>
      {state.status === "error" ? (
        <FormError message={state.message} links={errorLinks} />
      ) : null}

      <form
        action={formAction}
        id="about-page-form"
        className="grid gap-0"
        onChange={() => setDirty(true)}
      >
        <input
          type="hidden"
          name="workImagesText"
          value={JSON.stringify(workPayload)}
        />
        <input
          type="hidden"
          name="approachFeaturesText"
          value={JSON.stringify(featuresPayload)}
        />
        <input
          type="hidden"
          name="teamImagesText"
          value={JSON.stringify(teamPayload)}
        />
        <input
          type="hidden"
          name="historyImagesText"
          value={JSON.stringify(historyPayload)}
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
              {isPending ? "Saving..." : "Save about page"}
            </Button>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
          <div className="grid content-start gap-6">
            <FormSection
              id="about-hero"
              icon={<SparklesIcon />}
              title="Hero"
              description="The opening headline and intro copy at the top of the about page."
            >
              <div className="grid gap-5">
                <TextField
                  id="about-hero-title"
                  name="heroTitle"
                  label="Hero title"
                  value={values.heroTitle}
                  onChange={(value) => setValue("heroTitle", value)}
                  error={state.fieldErrors?.heroTitle?.[0]}
                  maxLength={200}
                  placeholder="Built to stand out."
                  required
                />
                <TextareaField
                  id="about-hero-lede"
                  name="heroLede"
                  label="Hero description"
                  value={values.heroLede}
                  onChange={(value) => setValue("heroLede", value)}
                  error={state.fieldErrors?.heroLede?.[0]}
                  maxLength={600}
                  className="min-h-24"
                  required
                />
                <ImageListEditor
                  id="about-work-images"
                  title="Project strip"
                  description="Shown in the scrolling strip below the hero."
                  images={workImages}
                  max={MAX_WORK_IMAGES}
                  onChange={updateWorkImages}
                  error={state.fieldErrors?.workImagesText?.[0]}
                />
              </div>
            </FormSection>

            <FormSection
              id="about-approach"
              icon={<InfoIcon />}
              title="Approach"
              description="The approach section: eyebrow, heading, description, feature cards, and capabilities."
            >
              <div className="grid gap-5">
                <div className="grid gap-4 md:grid-cols-[minmax(0,240px)_minmax(0,1fr)]">
                  <TextField
                    id="approach-eyebrow"
                    name="approachEyebrow"
                    label="Eyebrow"
                    value={values.approachEyebrow}
                    onChange={(value) => setValue("approachEyebrow", value)}
                    error={state.fieldErrors?.approachEyebrow?.[0]}
                    maxLength={100}
                    required
                  />
                  <TextField
                    id="approach-title"
                    name="approachTitle"
                    label="Section title"
                    value={values.approachTitle}
                    onChange={(value) => setValue("approachTitle", value)}
                    error={state.fieldErrors?.approachTitle?.[0]}
                    maxLength={200}
                    required
                  />
                </div>

                <TextareaField
                  id="approach-description"
                  name="approachDescription"
                  label="Section description"
                  value={values.approachDescription}
                  onChange={(value) =>
                    setValue("approachDescription", value)
                  }
                  error={state.fieldErrors?.approachDescription?.[0]}
                  maxLength={1000}
                  className="min-h-24"
                  required
                />

                <TextareaField
                  id="approach-capabilities"
                  name="approachCapabilitiesText"
                  label="Capabilities"
                  value={values.approachCapabilitiesText}
                  onChange={(value) =>
                    setValue("approachCapabilitiesText", value)
                  }
                  error={state.fieldErrors?.approachCapabilitiesText?.[0]}
                  hint="Put one capability per line (or separate with commas)."
                  maxLength={2000}
                  className="min-h-24"
                />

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

                  {state.fieldErrors?.approachFeaturesText?.[0] ? (
                    <p
                      className="text-xs font-medium text-destructive"
                      role="alert"
                    >
                      {state.fieldErrors.approachFeaturesText[0]}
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
                          onChange={(src) =>
                            updateFeature(index, { image: src })
                          }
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
                      No feature cards yet. The approach section will show the
                      heading and description only.
                    </p>
                  ) : null}
                </div>
              </div>
            </FormSection>

            <FormSection
              id="about-team"
              icon={<UsersIcon />}
              title="Team section"
              description="The dark team section: heading, button, and team slider."
            >
              <div className="grid gap-5">
                <div className="grid gap-4 md:grid-cols-[minmax(0,240px)_minmax(0,1fr)]">
                  <TextField
                    id="team-eyebrow"
                    name="teamEyebrow"
                    label="Eyebrow"
                    value={values.teamEyebrow}
                    onChange={(value) => setValue("teamEyebrow", value)}
                    error={state.fieldErrors?.teamEyebrow?.[0]}
                    maxLength={100}
                    required
                  />
                  <TextField
                    id="team-title"
                    name="teamTitle"
                    label="Section title"
                    value={values.teamTitle}
                    onChange={(value) => setValue("teamTitle", value)}
                    error={state.fieldErrors?.teamTitle?.[0]}
                    maxLength={200}
                    required
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <TextField
                    id="team-cta-label"
                    name="teamCtaLabel"
                    label="Button label"
                    value={values.teamCtaLabel}
                    onChange={(value) => setValue("teamCtaLabel", value)}
                    error={state.fieldErrors?.teamCtaLabel?.[0]}
                    maxLength={100}
                    required
                  />
                  <TextField
                    id="team-cta-href"
                    name="teamCtaHref"
                    label="Button link"
                    value={values.teamCtaHref}
                    onChange={(value) => setValue("teamCtaHref", value)}
                    error={state.fieldErrors?.teamCtaHref?.[0]}
                    maxLength={300}
                    placeholder="/team"
                    required
                  />
                </div>

                <ImageListEditor
                  id="about-team-images"
                  title="Team slider images"
                  description="Shown in the team carousel."
                  images={teamImages}
                  max={MAX_TEAM_IMAGES}
                  onChange={updateTeamImages}
                  error={state.fieldErrors?.teamImagesText?.[0]}
                />
              </div>
            </FormSection>

            <FormSection
              id="about-history"
              icon={<ImagesIcon />}
              title="History section"
              description="The scrolling collage section at the bottom of the about page."
            >
              <div className="grid gap-5">
                <div className="grid gap-4 md:grid-cols-2">
                  <TextareaField
                    id="history-title"
                    name="historyTitle"
                    label="History title"
                    value={values.historyTitle}
                    onChange={(value) => setValue("historyTitle", value)}
                    error={state.fieldErrors?.historyTitle?.[0]}
                    hint="Put one line in each row."
                    maxLength={300}
                    className="min-h-28"
                    required
                  />
                  <TextField
                    id="history-title-mobile"
                    name="historyTitleMobile"
                    label="Mobile history title"
                    value={values.historyTitleMobile}
                    onChange={(value) =>
                      setValue("historyTitleMobile", value)
                    }
                    error={state.fieldErrors?.historyTitleMobile?.[0]}
                    maxLength={100}
                    required
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <TextField
                    id="history-cta-label"
                    name="historyCtaLabel"
                    label="Button label"
                    value={values.historyCtaLabel}
                    onChange={(value) => setValue("historyCtaLabel", value)}
                    error={state.fieldErrors?.historyCtaLabel?.[0]}
                    maxLength={100}
                    required
                  />
                  <TextField
                    id="history-cta-href"
                    name="historyCtaHref"
                    label="Button link"
                    value={values.historyCtaHref}
                    onChange={(value) => setValue("historyCtaHref", value)}
                    error={state.fieldErrors?.historyCtaHref?.[0]}
                    maxLength={300}
                    placeholder="/team"
                    required
                  />
                </div>

                <ImageListEditor
                  id="about-history-images"
                  title="History collage images"
                  description="Shown in the collage in display order."
                  images={historyImages}
                  max={MAX_HISTORY_IMAGES}
                  onChange={updateHistoryImages}
                  error={state.fieldErrors?.historyImagesText?.[0]}
                  hint="Image 3 appears as the small overlapping card in the collage."
                />
              </div>
            </FormSection>
          </div>

          <aside className="hidden content-start gap-4 xl:grid">
            <AboutPreview values={values} />
            <Card className="gap-3 py-4">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-sm">
                  <LightbulbIcon className="size-4 text-amber-500" />
                  Quick tips
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-2 text-xs text-muted-foreground">
                <p>Use the arrows to reorder images and feature cards.</p>
                <p>Empty image slots are ignored when you save.</p>
                <p>Put one capability per line in the capabilities box.</p>
              </CardContent>
            </Card>
          </aside>
        </div>
      </form>
    </>
  );
}
