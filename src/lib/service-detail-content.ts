import { z } from "zod";

import { serviceDetailsData } from "@/data/service-details-data";
import type { ServiceDetailContent } from "@/types/service-detail-dt";

const text = (max: number) => z.string().trim().max(max).default("");

const textList = (maxItems: number, maxLength: number) =>
  z
    .array(z.string().trim().max(maxLength))
    .max(maxItems)
    .default([])
    .transform((items) => items.filter((item) => item.length > 0));

const image = z.object({
  src: z.string().trim().max(2000).default(""),
  alt: z.string().trim().max(300).default(""),
  key: z.string().trim().max(600).optional(),
});

/**
 * Shape stored in `Service.detailContent`. Everything here is edited in the
 * admin, so the schema is intentionally lenient and fills missing fields.
 */
export const serviceDetailContentSchema = z.object({
  index: text(20),
  metaTitle: text(200),
  metaDescription: text(500),
  keywords: textList(30, 120),
  hero: z.object({
    eyebrow: text(120),
    title: text(200),
    intro: text(2000),
    highlights: textList(20, 120),
    ctaLabel: text(120),
    image,
  }),
  banner: image,
  process: z.object({
    eyebrow: text(120),
    title: text(200),
    description: text(2000),
    steps: z
      .array(
        z.object({
          title: text(200),
          description: text(2000),
        }),
      )
      .max(30)
      .default([]),
  }),
  offerings: z.object({
    eyebrow: text(120),
    title: text(200),
    intro: text(2000),
    items: z
      .array(
        z.object({
          title: text(200),
          description: text(2000),
        }),
      )
      .max(40)
      .default([]),
  }),
  faq: z.object({
    eyebrow: text(120),
    title: text(200),
    items: z
      .array(
        z.object({
          question: text(500),
          answer: text(5000),
        }),
      )
      .max(30)
      .default([]),
  }),
  message: z.object({
    eyebrow: text(120),
    title: text(200),
    description: text(2000),
    image,
  }),
  cta: z.object({
    eyebrow: text(120),
    title: text(200),
    description: text(2000),
    buttonLabel: text(120),
  }),
});

export function parseServiceDetailContent(
  value: unknown,
): ServiceDetailContent | null {
  const parsed = serviceDetailContentSchema.safeParse(value);
  return parsed.success ? parsed.data : null;
}

export function defaultServiceDetailContent(input: {
  title?: string;
  description?: string;
  image?: string | null;
  index?: string;
}): ServiceDetailContent {
  const title = input.title === undefined ? "Service" : input.title.trim();
  const description = input.description?.trim() || "";

  return serviceDetailContentSchema.parse({
    index: input.index ?? "",
    metaTitle: title,
    metaDescription: description,
    keywords: [],
    hero: {
      eyebrow: title,
      title,
      intro: description,
      highlights: [],
      ctaLabel: "Start a project",
      image: { src: input.image ?? "", alt: title },
    },
    banner: { src: "", alt: "" },
    process: {
      eyebrow: "Our process",
      title: "",
      description: "",
      steps: [],
    },
    offerings: {
      eyebrow: "What we offer",
      title: "",
      intro: "",
      items: [],
    },
    faq: { eyebrow: "Good to know", title: "", items: [] },
    message: {
      eyebrow: "",
      title: "",
      description: "",
      image: { src: "", alt: "" },
    },
    cta: {
      eyebrow: "Ready when you are",
      title: "Let's build it together.",
      description: "",
      buttonLabel: "Start the conversation",
    },
  });
}

function staticServiceDetailContent(
  slug: string,
): ServiceDetailContent | null {
  const detail = serviceDetailsData.find((item) => item.slug === slug);
  return detail ? parseServiceDetailContent(detail) : null;
}

/**
 * Resolution order: saved admin content, then the original static content for
 * the six seeded services, then content derived from the service row.
 */
export function resolveServiceDetailContent(input: {
  slug: string;
  title: string;
  description: string;
  image: string | null;
  detailContent: unknown;
  index?: string;
}): ServiceDetailContent {
  const saved = parseServiceDetailContent(input.detailContent);
  const staticContent = saved ? null : staticServiceDetailContent(input.slug);
  const content =
    saved ??
    staticContent ??
    defaultServiceDetailContent({
      title: input.title,
      description: input.description,
      image: input.image,
      index: input.index,
    });

  const withFallbacks: ServiceDetailContent = {
    ...content,
    index: content.index || input.index || "",
    hero: {
      ...content.hero,
      eyebrow: content.hero.eyebrow || input.title,
      title: content.hero.title || input.title,
      intro: content.hero.intro || input.description,
      image: {
        ...content.hero.image,
        src: content.hero.image.src || input.image || "",
        alt: content.hero.image.alt || input.title,
      },
    },
  };

  return withFallbacks;
}

/** UploadThing keys referenced by a detail payload, for cleanup on replace. */
export function serviceDetailImageKeys(value: unknown): string[] {
  const content = parseServiceDetailContent(value);
  if (!content) return [];

  return [
    content.hero.image.key,
    content.banner.key,
    content.message.image.key,
  ].filter((key): key is string => Boolean(key));
}
