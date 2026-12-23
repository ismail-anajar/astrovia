"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { prisma } from "@/lib/prisma";
import { CACHE_TAGS } from "@/lib/cache-tags";
import { SOCIAL_PLATFORMS } from "@/lib/social";
import { requireAdmin } from "@/lib/auth";
import { deleteUploadedFile } from "@/lib/uploadthing-server";
import { normalizeRichTextForStorage } from "@/lib/rich-text-server";
import {
  parseServiceDetailContent,
  serviceDetailImageKeys,
} from "@/lib/service-detail-content";
import { Prisma } from "@/generated/prisma/client";
import type { ServiceDetailContent } from "@/types/service-detail-dt";

export type AdminFormState = {
  status: "idle" | "error";
  message: string;
  fieldErrors?: Record<string, string[] | undefined>;
};

const slugSchema = z
  .string()
  .trim()
  .max(140)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers, and hyphens only.")
  .optional();

const serviceSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(140),
  slug: slugSchema,
  description: z.string().trim().min(1, "Description is required").max(3000),
  image: z.string().trim().max(600).optional(),
  imageKey: z.string().trim().max(600).optional(),
  sortOrder: z.coerce.number().int().min(0).max(100000),
  published: z.boolean(),
});

const teamSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(140),
  role: z.string().trim().min(1, "Role is required").max(140),
  image: z.string().trim().min(1, "Upload an image").max(600),
  imageKey: z.string().trim().max(600).optional(),
  description: z.string().trim().min(1, "Description is required").max(3000),
  detailsText: z.string().max(4000),
  skillsText: z.string().max(4000),
  sortOrder: z.coerce.number().int().min(0).max(100000),
  published: z.boolean(),
});

const portfolioSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(140),
  slug: slugSchema,
  subtitle: z.string().trim().max(200).optional(),
  image: z.string().trim().min(1, "Upload an image").max(600),
  imageKey: z.string().trim().max(600).optional(),
  detail: z.string().max(250000),
  tagsText: z.string().max(1000),
  filterCategory: z.array(z.string().trim().min(1).max(140)).max(100),
  category: z.string().trim().max(100).optional(),
  homeOrder: z.coerce.number().int().min(1).max(1000).nullable(),
  gridOrder: z.coerce.number().int().min(1).max(1000).nullable(),
  published: z.boolean(),
});

const faqSchema = z.object({
  question: z.string().trim().min(1, "Question is required").max(500),
  answer: z.string().trim().min(1, "Answer is required").max(5000),
  slug: slugSchema,
  sortOrder: z.coerce.number().int().min(0).max(100000),
  published: z.boolean(),
});

const reorderIdsSchema = z
  .array(z.number().int().positive())
  .min(1)
  .max(1000)
  .refine((ids) => new Set(ids).size === ids.length, {
    message: "Duplicate ids.",
  });

export type ReorderResult =
  | { status: "success" }
  | { status: "error"; message: string };

type ReorderKind = "service" | "teamMember" | "faq";

class OrderListChangedError extends Error {
  constructor() {
    super("Order list changed");
    this.name = "OrderListChangedError";
  }
}

const REORDER_FAILED_MESSAGE = "Could not save the new order.";

async function applySortOrder(
  kind: ReorderKind,
  orderedIds: number[],
): Promise<void> {
  await prisma.$transaction(async (tx) => {
    let existingIds: number[];

    switch (kind) {
      case "service": {
        const rows = await tx.service.findMany({ select: { id: true } });
        existingIds = rows.map((row) => row.id);
        break;
      }
      case "teamMember": {
        const rows = await tx.teamMember.findMany({ select: { id: true } });
        existingIds = rows.map((row) => row.id);
        break;
      }
      case "faq": {
        const rows = await tx.faq.findMany({ select: { id: true } });
        existingIds = rows.map((row) => row.id);
        break;
      }
    }

    const existingSet = new Set(existingIds);
    if (
      existingSet.size !== orderedIds.length ||
      orderedIds.some((id) => !existingSet.has(id))
    ) {
      throw new OrderListChangedError();
    }

    for (const [index, id] of orderedIds.entries()) {
      switch (kind) {
        case "service":
          await tx.service.update({
            where: { id },
            data: { sortOrder: index },
          });
          break;
        case "teamMember":
          await tx.teamMember.update({
            where: { id },
            data: { sortOrder: index },
          });
          break;
        case "faq":
          await tx.faq.update({ where: { id }, data: { sortOrder: index } });
          break;
      }
    }
  });
}

async function saveSortOrder(
  kind: ReorderKind,
  ids: number[],
): Promise<ReorderResult> {
  const parsed = reorderIdsSchema.safeParse(ids);
  if (!parsed.success) {
    return { status: "error", message: REORDER_FAILED_MESSAGE };
  }

  try {
    await applySortOrder(kind, parsed.data);
  } catch (error) {
    if (error instanceof OrderListChangedError) {
      return {
        status: "error",
        message: "The list changed. Reload the page and try again.",
      };
    }
    console.error(`saveSortOrder(${kind})`, error);
    return { status: "error", message: REORDER_FAILED_MESSAGE };
  }

  return { status: "success" };
}

const servicesPageSchema = z.object({
  introTitle: z.string().trim().min(1, "Intro title is required").max(300),
  scrollLabel: z.string().trim().min(1, "Scroll label is required").max(100),
  bannerImage: z.string().trim().max(600).optional(),
  bannerImageKey: z.string().trim().max(600).optional(),
  bannerAlt: z.string().trim().max(300).optional(),
  sectionTitle: z.string().trim().min(1, "Section title is required").max(600),
  galleryTitle: z.string().trim().min(1, "Gallery title is required").max(200),
  galleryLink: z.string().trim().min(1, "Gallery link is required").max(300),
  galleryLinkLabel: z.string().trim().min(1, "Button label is required").max(100),
  galleryImagesText: z.string().max(10000),
});

const heroGalleryItemSchema = z.object({
  src: z.string().trim().min(1, "Image is required").max(600),
  alt: z.string().trim().max(200),
  href: z.string().trim().min(1, "Link is required").max(300),
});

const homeFeatureSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(140),
  description: z.string().trim().min(1, "Description is required").max(1000),
  image: z.string().trim().min(1, "Image is required").max(600),
});

const homePageSchema = z.object({
  heroTitle: z.string().trim().min(1, "Hero title is required").max(200),
  heroDescription: z
    .string()
    .trim()
    .min(1, "Hero description is required")
    .max(1000),
  heroPrimaryLabel: z
    .string()
    .trim()
    .min(1, "Button label is required")
    .max(100),
  heroPrimaryHref: z.string().trim().min(1, "Button link is required").max(300),
  heroSecondaryLabel: z
    .string()
    .trim()
    .min(1, "Button label is required")
    .max(100),
  heroSecondaryHref: z
    .string()
    .trim()
    .min(1, "Button link is required")
    .max(300),
  aboutIntro: z.string().trim().min(1, "About intro is required").max(600),
  aboutCtaLabel: z.string().trim().min(1, "Button label is required").max(100),
  aboutCtaHref: z.string().trim().min(1, "Button link is required").max(300),
  servicesLabel: z
    .string()
    .trim()
    .min(1, "Services label is required")
    .max(100),
  servicesCtaLabel: z
    .string()
    .trim()
    .min(1, "Button label is required")
    .max(100),
  servicesCtaHref: z.string().trim().min(1, "Button link is required").max(300),
  portfolioTitle: z
    .string()
    .trim()
    .min(1, "Portfolio title is required")
    .max(600),
  portfolioCtaLabel: z
    .string()
    .trim()
    .min(1, "Button label is required")
    .max(100),
  portfolioCtaHref: z
    .string()
    .trim()
    .min(1, "Button link is required")
    .max(300),
});

const aboutImageSchema = z.object({
  src: z.string().trim().min(1, "Image is required").max(600),
  alt: z.string().trim().max(200),
});

const aboutFeatureSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(140),
  description: z.string().trim().min(1, "Description is required").max(1000),
  image: z.string().trim().min(1, "Image is required").max(600),
});

const aboutPageSchema = z.object({
  heroTitle: z.string().trim().min(1, "Hero title is required").max(200),
  heroLede: z.string().trim().min(1, "Hero description is required").max(600),
  approachEyebrow: z
    .string()
    .trim()
    .min(1, "Eyebrow label is required")
    .max(100),
  approachTitle: z.string().trim().min(1, "Section title is required").max(200),
  approachDescription: z
    .string()
    .trim()
    .min(1, "Section description is required")
    .max(1000),
  approachCapabilitiesText: z.string().max(2000),
  teamEyebrow: z.string().trim().min(1, "Eyebrow label is required").max(100),
  teamTitle: z.string().trim().min(1, "Section title is required").max(200),
  teamCtaLabel: z.string().trim().min(1, "Button label is required").max(100),
  teamCtaHref: z.string().trim().min(1, "Button link is required").max(300),
  historyTitle: z.string().trim().min(1, "History title is required").max(300),
  historyTitleMobile: z
    .string()
    .trim()
    .min(1, "Mobile history title is required")
    .max(100),
  historyCtaLabel: z.string().trim().min(1, "Button label is required").max(100),
  historyCtaHref: z.string().trim().min(1, "Button link is required").max(300),
});

const footerLinkSchema = z.object({
  label: z.string().trim().min(1, "Label is required").max(100),
  href: z.string().trim().min(1, "Link is required").max(300),
});

const socialLinkSchema = z.object({
  platform: z.enum(SOCIAL_PLATFORMS),
  url: z
    .string()
    .trim()
    .min(1, "URL is required")
    .max(300)
    .regex(/^https?:\/\//i, "Use a full URL starting with http:// or https://"),
});

const siteSettingsSchema = z.object({
  footerTagline: z.string().trim().max(200),
  footerEmail: z
    .string()
    .trim()
    .max(200)
    .refine(
      (value) => !value || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
      "Enter a valid email address",
    ),
  footerPhone: z.string().trim().max(60),
  footerBigText: z.string().trim().max(100),
  footerBigTextHref: z.string().trim().max(300),
  footerPoweredBy: z.string().trim().max(200),
  footerCopyright: z.string().trim().max(300),
});

function text(formData: FormData, key: string): string {
  return String(formData.get(key) ?? "").trim();
}

function optionalText(formData: FormData, key: string): string | undefined {
  const value = text(formData, key);
  return value || undefined;
}

function parseDetailPayload(raw: string): ServiceDetailContent | null {
  if (!raw) return null;

  try {
    return parseServiceDetailContent(JSON.parse(raw));
  } catch {
    return null;
  }
}

type PortfolioDetailSync = {
  title: string;
  category: string;
  filters: string[];
  image: string;
};

function parsePortfolioDetailPayload(
  raw: string,
  sync?: PortfolioDetailSync,
): Prisma.InputJsonValue | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw);
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      return null;
    }

    const record = value as Record<string, unknown>;
    record.summary =
      typeof record.summary === "string"
        ? normalizeRichTextForStorage(record.summary)
        : "";
    if (sync) {
      record.title = sync.title;
      record.category = sync.category;
      record.filters = sync.filters;
      const existingCover =
        record.cover &&
        typeof record.cover === "object" &&
        !Array.isArray(record.cover)
          ? (record.cover as Record<string, unknown>)
          : {};
      record.cover = {
        ...existingCover,
        src: sync.image,
        width:
          typeof existingCover.width === "number"
            ? existingCover.width
            : 1600,
        height:
          typeof existingCover.height === "number"
            ? existingCover.height
            : 1000,
        alt:
          typeof existingCover.alt === "string" &&
          existingCover.alt.trim().length > 0
            ? existingCover.alt
            : sync.title,
      };
    }
    delete record.description;
    delete record.deliverables;
    delete record.year;
    delete record.location;
    return record as Prisma.InputJsonValue;
  } catch {
    return null;
  }
}

function idFrom(formData: FormData): number | null {
  const raw = text(formData, "id");
  if (!raw) return null;
  const id = Number.parseInt(raw, 10);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

function nullableOrder(formData: FormData, key: string): number | null {
  const raw = text(formData, key);
  if (!raw) return null;
  const value = Number.parseInt(raw, 10);
  return Number.isSafeInteger(value) && value > 0 ? value : null;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120) || "item";
}

async function uniqueServiceSlug(base: string, excludeId?: number) {
  return findUniqueSlug(base, excludeId, (slug) =>
    prisma.service.findUnique({ where: { slug }, select: { id: true } }),
  );
}

async function uniqueTeamSlug(base: string, excludeId?: number) {
  return findUniqueSlug(base, excludeId, (slug) =>
    prisma.teamMember.findUnique({ where: { slug }, select: { id: true } }),
  );
}

async function uniquePortfolioSlug(base: string, excludeId?: number) {
  return findUniqueSlug(base, excludeId, (slug) =>
    prisma.portfolioProject.findUnique({ where: { slug }, select: { id: true } }),
  );
}

async function uniqueFaqSlug(base: string, excludeId?: number) {
  return findUniqueSlug(base, excludeId, (slug) =>
    prisma.faq.findUnique({ where: { slug }, select: { id: true } }),
  );
}

async function findUniqueSlug(
  base: string,
  excludeId: number | undefined,
  lookup: (slug: string) => Promise<{ id: number } | null>,
): Promise<string> {
  const root = slugify(base);
  let candidate = root;
  let suffix = 2;

  while (true) {
    const existing = await lookup(candidate);
    if (!existing || existing.id === excludeId) return candidate;
    candidate = `${root}-${suffix}`;
    suffix += 1;
  }
}

function revalidateContent(tag: string) {
  updateTag(tag);
}

function revalidatePortfolioContent(
  slugs: Array<string | null | undefined> = [],
) {
  revalidateContent(CACHE_TAGS.portfolio);
  revalidatePath("/");
  revalidatePath("/portfolio");
  revalidatePath("/portfolio/[slug]", "page");
  for (const slug of Array.from(new Set(slugs))) {
    if (slug) revalidatePath(`/portfolio/${slug}`);
  }
}

function parseDetailLines(raw: string) {
  const excludedLabels = new Set([
    "location",
    "based in",
    "phone",
    "phone number",
    "email",
    "experience",
  ]);

  return raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .flatMap((line) => {
      const index = line.indexOf(":");
      if (index < 1) return [];
      const label = line.slice(0, index).trim();
      if (excludedLabels.has(label.toLowerCase())) return [];
      return [
        {
          label,
          value: line.slice(index + 1).trim(),
        },
      ];
    });
}

function parseSkillTags(raw: string) {
  return [
    ...new Set(
      raw
        .split(/\r?\n/)
        .map((tag) => tag.trim())
        .filter(Boolean),
    ),
  ];
}

function parseTags(raw: string) {
  return raw
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
}

function parseJsonArray<T>(raw: string, schema: z.ZodType<T>): T[] | null {
  if (!raw.trim()) return [];
  try {
    const parsed = z.array(schema).safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}

export async function saveServicesPageContent(
  _state: AdminFormState,
  formData: FormData,
): Promise<AdminFormState> {
  await requireAdmin();

  const parsed = servicesPageSchema.safeParse({
    introTitle: text(formData, "introTitle"),
    scrollLabel: text(formData, "scrollLabel"),
    bannerImage: optionalText(formData, "bannerImage"),
    bannerImageKey: optionalText(formData, "bannerImageKey"),
    bannerAlt: optionalText(formData, "bannerAlt"),
    sectionTitle: text(formData, "sectionTitle"),
    galleryTitle: text(formData, "galleryTitle"),
    galleryLink: text(formData, "galleryLink"),
    galleryLinkLabel: text(formData, "galleryLinkLabel"),
    galleryImagesText: text(formData, "galleryImagesText"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const galleryImages = parsed.data.galleryImagesText
    .split(/\r?\n/)
    .map((image) => image.trim())
    .filter(Boolean)
    .slice(0, 18);

  await prisma.servicesPageContent.upsert({
    where: { id: 1 },
    create: {
      id: 1,
      introTitle: parsed.data.introTitle,
      scrollLabel: parsed.data.scrollLabel,
      bannerImage: parsed.data.bannerImage || null,
      bannerImageKey: parsed.data.bannerImageKey || null,
      bannerAlt:
        parsed.data.bannerAlt ||
        "Astrovia Agency services",
      sectionTitle: parsed.data.sectionTitle,
      galleryTitle: parsed.data.galleryTitle,
      galleryLink: parsed.data.galleryLink,
      galleryLinkLabel: parsed.data.galleryLinkLabel,
      galleryImages,
    },
    update: {
      introTitle: parsed.data.introTitle,
      scrollLabel: parsed.data.scrollLabel,
      bannerImage: parsed.data.bannerImage || null,
      bannerImageKey: parsed.data.bannerImageKey || null,
      bannerAlt:
        parsed.data.bannerAlt ||
        "Astrovia Agency services",
      sectionTitle: parsed.data.sectionTitle,
      galleryTitle: parsed.data.galleryTitle,
      galleryLink: parsed.data.galleryLink,
      galleryLinkLabel: parsed.data.galleryLinkLabel,
      galleryImages,
    },
  });

  revalidateContent(CACHE_TAGS.services);
  redirect("/admin/services/page?saved=1");
}

export async function saveService(
  _state: AdminFormState,
  formData: FormData,
): Promise<AdminFormState> {
  await requireAdmin();

  const parsed = serviceSchema.safeParse({
    title: text(formData, "title"),
    slug: optionalText(formData, "slug"),
    description: text(formData, "description"),
    image: optionalText(formData, "image"),
    imageKey: optionalText(formData, "imageKey"),
    sortOrder: text(formData, "sortOrder") || "0",
    published: formData.get("published") === "on",
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const detail = parseDetailPayload(text(formData, "detail"));

  if (!detail) {
    return {
      status: "error",
      message:
        "The service detail content could not be read. Reload the page and try again.",
      fieldErrors: { detail: ["Invalid detail content."] },
    };
  }

  const id = idFrom(formData);
  const slug = await uniqueServiceSlug(parsed.data.slug || parsed.data.title, id ?? undefined);

  const data = {
    title: parsed.data.title,
    slug,
    description: parsed.data.description,
    image: parsed.data.image || null,
    imageKey: parsed.data.imageKey || null,
    detailContent: detail as unknown as Prisma.InputJsonValue,
    sortOrder: parsed.data.sortOrder,
    published: parsed.data.published,
  };

  if (id) {
    const existing = await prisma.service.findUnique({
      where: { id },
      select: { imageKey: true, detailContent: true },
    });

    if (!existing) {
      return { status: "error", message: "Service not found." };
    }

    if (existing.imageKey && existing.imageKey !== data.imageKey) {
      await deleteUploadedFile(existing.imageKey);
    }

    await prisma.service.update({ where: { id }, data });

    const nextKeys = new Set(serviceDetailImageKeys(detail));
    const removedKeys = serviceDetailImageKeys(existing.detailContent).filter(
      (key) => !nextKeys.has(key),
    );

    await Promise.allSettled(
      removedKeys.map((key) => deleteUploadedFile(key)),
    );
  } else {
    await prisma.service.create({ data });
  }

  revalidateContent(CACHE_TAGS.services);
  revalidatePath("/portfolio");
  redirect("/admin/services?saved=1");
}

export async function setServicePublished(
  id: number,
  published: boolean,
): Promise<{ status: "success" } | { status: "error"; message: string }> {
  await requireAdmin();

  if (!Number.isSafeInteger(id) || id <= 0) {
    return { status: "error", message: "Service not found." };
  }

  try {
    await prisma.service.update({
      where: { id },
      data: { published },
    });
  } catch {
    return { status: "error", message: "Could not update this service." };
  }

  revalidateContent(CACHE_TAGS.services);
  revalidatePath("/portfolio");
  revalidatePath("/admin/services");
  return { status: "success" };
}

export async function deleteService(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = idFrom(formData);
  if (!id) redirect("/admin/services");

  const existing = await prisma.service.findUnique({
    where: { id },
    select: { imageKey: true, detailContent: true },
  });

  if (!existing) redirect("/admin/services");

  await prisma.service.delete({ where: { id } });
  await deleteUploadedFile(existing.imageKey);
  await Promise.allSettled(
    serviceDetailImageKeys(existing.detailContent).map((key) =>
      deleteUploadedFile(key),
    ),
  );
  revalidateContent(CACHE_TAGS.services);
  revalidatePath("/portfolio");
  redirect("/admin/services?deleted=1");
}

export async function reorderServices(ids: number[]): Promise<ReorderResult> {
  await requireAdmin();
  const result = await saveSortOrder("service", ids);
  if (result.status === "success") {
    revalidateContent(CACHE_TAGS.services);
    revalidatePath("/admin/services");
    revalidatePath("/");
    revalidatePath("/services");
    revalidatePath("/portfolio");
  }
  return result;
}

export async function setTeamPublished(
  id: number,
  published: boolean,
): Promise<{ status: "success" } | { status: "error"; message: string }> {
  await requireAdmin();

  if (!Number.isSafeInteger(id) || id <= 0) {
    return { status: "error", message: "Team member not found." };
  }

  try {
    await prisma.teamMember.update({
      where: { id },
      data: { published },
    });
  } catch {
    return { status: "error", message: "Could not update this team member." };
  }

  revalidateContent(CACHE_TAGS.team);
  revalidatePath("/admin/team");
  return { status: "success" };
}

export async function saveTeamMember(
  _state: AdminFormState,
  formData: FormData,
): Promise<AdminFormState> {
  await requireAdmin();

  const parsed = teamSchema.safeParse({
    name: text(formData, "name"),
    role: text(formData, "role"),
    image: text(formData, "image"),
    imageKey: optionalText(formData, "imageKey"),
    description: text(formData, "description"),
    detailsText: text(formData, "detailsText"),
    skillsText: text(formData, "skillsText"),
    sortOrder: text(formData, "sortOrder") || "0",
    published: formData.get("published") === "on",
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const id = idFrom(formData);
  const slug = await uniqueTeamSlug(parsed.data.name, id ?? undefined);

  const data = {
    name: parsed.data.name,
    slug,
    role: parsed.data.role,
    image: parsed.data.image,
    imageKey: parsed.data.imageKey || null,
    phone: "",
    email: "",
    description: parsed.data.description,
    details: parseDetailLines(parsed.data.detailsText),
    experience: [],
    skills: parseSkillTags(parsed.data.skillsText),
    sortOrder: parsed.data.sortOrder,
    published: parsed.data.published,
  };

  if (id) {
    const existing = await prisma.teamMember.findUnique({
      where: { id },
      select: { imageKey: true },
    });

    if (!existing) {
      return { status: "error", message: "Team member not found." };
    }

    if (existing.imageKey && existing.imageKey !== data.imageKey) {
      await deleteUploadedFile(existing.imageKey);
    }

    await prisma.teamMember.update({ where: { id }, data });
  } else {
    await prisma.teamMember.create({ data });
  }

  revalidateContent(CACHE_TAGS.team);
  redirect("/admin/team?saved=1");
}

export async function deleteTeamMember(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = idFrom(formData);
  if (!id) redirect("/admin/team");

  const existing = await prisma.teamMember.findUnique({
    where: { id },
    select: { imageKey: true },
  });

  if (!existing) redirect("/admin/team");

  await prisma.teamMember.delete({ where: { id } });
  await deleteUploadedFile(existing.imageKey);
  revalidateContent(CACHE_TAGS.team);
  redirect("/admin/team?deleted=1");
}

export async function reorderTeamMembers(
  ids: number[],
): Promise<ReorderResult> {
  await requireAdmin();
  const result = await saveSortOrder("teamMember", ids);
  if (result.status === "success") {
    revalidateContent(CACHE_TAGS.team);
    revalidatePath("/admin/team");
    revalidatePath("/team");
    revalidatePath("/team-details");
  }
  return result;
}

export async function savePortfolioProject(
  _state: AdminFormState,
  formData: FormData,
): Promise<AdminFormState> {
  await requireAdmin();

  const parsed = portfolioSchema.safeParse({
    title: text(formData, "title"),
    slug: optionalText(formData, "slug"),
    subtitle: optionalText(formData, "subtitle"),
    image: text(formData, "image"),
    imageKey: optionalText(formData, "imageKey"),
    detail: text(formData, "detail"),
    tagsText: text(formData, "tagsText"),
    filterCategory: formData.getAll("filterCategory"),
    category: optionalText(formData, "category"),
    homeOrder: nullableOrder(formData, "homeOrder"),
    gridOrder: nullableOrder(formData, "gridOrder"),
    published: formData.get("published") === "on",
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const serviceOptions = await prisma.service.findMany({
    select: { slug: true },
  });
  const validServiceSlugs = new Set(
    serviceOptions.map((service) => service.slug),
  );
  const filterCategory = Array.from(
    new Set(
      parsed.data.filterCategory.filter((slug) => validServiceSlugs.has(slug)),
    ),
  );

  const detail = parsePortfolioDetailPayload(parsed.data.detail, {
    title: parsed.data.title,
    category: parsed.data.category || "",
    filters: filterCategory,
    image: parsed.data.image,
  });
  if (!detail) {
    return {
      status: "error",
      message: "The portfolio detail content could not be read.",
      fieldErrors: { detail: ["Invalid detail content."] },
    };
  }

  const id = idFrom(formData);
  const slug = await uniquePortfolioSlug(
    parsed.data.slug || parsed.data.title,
    id ?? undefined,
  );

  const data = {
    title: parsed.data.title,
    slug,
    subtitle: parsed.data.subtitle || null,
    year: null,
    image: parsed.data.image,
    imageKey: parsed.data.imageKey || null,
    tags: parseTags(parsed.data.tagsText),
    filterCategory,
    category: parsed.data.category || null,
    detailContent: detail,
    homeOrder: parsed.data.homeOrder,
    gridOrder: parsed.data.gridOrder,
    published: parsed.data.published,
  };

  let previousSlug: string | null = null;

  if (id) {
    const existing = await prisma.portfolioProject.findUnique({
      where: { id },
      select: { imageKey: true, slug: true },
    });

    if (!existing) {
      return { status: "error", message: "Project not found." };
    }

    previousSlug = existing.slug;

    if (existing.imageKey && existing.imageKey !== data.imageKey) {
      await deleteUploadedFile(existing.imageKey);
    }

    await prisma.portfolioProject.update({ where: { id }, data });
  } else {
    await prisma.portfolioProject.create({ data });
  }

  revalidatePortfolioContent([previousSlug, slug]);
  redirect("/admin/portfolio?saved=1");
}

export async function setPortfolioPublished(
  id: number,
  published: boolean,
): Promise<{ status: "success" } | { status: "error"; message: string }> {
  await requireAdmin();

  if (!Number.isSafeInteger(id) || id <= 0) {
    return { status: "error", message: "Project not found." };
  }

  let slug: string;
  try {
    const updated = await prisma.portfolioProject.update({
      where: { id },
      data: { published },
      select: { slug: true },
    });
    slug = updated.slug;
  } catch {
    return { status: "error", message: "Could not update this project." };
  }

  revalidatePortfolioContent([slug]);
  revalidatePath("/admin/portfolio");
  return { status: "success" };
}

export async function deletePortfolioProject(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = idFrom(formData);
  if (!id) redirect("/admin/portfolio");

  const existing = await prisma.portfolioProject.findUnique({
    where: { id },
    select: { imageKey: true, slug: true },
  });

  if (!existing) redirect("/admin/portfolio");

  await prisma.portfolioProject.delete({ where: { id } });
  await deleteUploadedFile(existing.imageKey);
  revalidatePortfolioContent([existing.slug]);
  redirect("/admin/portfolio?deleted=1");
}

export async function saveFaq(
  _state: AdminFormState,
  formData: FormData,
): Promise<AdminFormState> {
  await requireAdmin();

  const parsed = faqSchema.safeParse({
    question: text(formData, "question"),
    answer: text(formData, "answer"),
    slug: optionalText(formData, "slug"),
    sortOrder: text(formData, "sortOrder") || "0",
    published: formData.get("published") === "on",
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const id = idFrom(formData);
  const slug = await uniqueFaqSlug(parsed.data.slug || parsed.data.question, id ?? undefined);

  const data = {
    question: parsed.data.question,
    answer: parsed.data.answer,
    slug,
    sortOrder: parsed.data.sortOrder,
    published: parsed.data.published,
  };

  if (id) {
    await prisma.faq.update({ where: { id }, data });
  } else {
    await prisma.faq.create({ data });
  }

  revalidateContent(CACHE_TAGS.faqs);
  redirect("/admin/faqs?saved=1");
}

export async function deleteFaq(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = idFrom(formData);
  if (!id) redirect("/admin/faqs");

  await prisma.faq.delete({ where: { id } }).catch(() => {});
  revalidateContent(CACHE_TAGS.faqs);
  redirect("/admin/faqs?deleted=1");
}

export async function reorderFaqs(ids: number[]): Promise<ReorderResult> {
  await requireAdmin();
  const result = await saveSortOrder("faq", ids);
  if (result.status === "success") {
    revalidateContent(CACHE_TAGS.faqs);
    revalidatePath("/admin/faqs");
    revalidatePath("/faq");
  }
  return result;
}

export async function saveAboutPageContent(
  _state: AdminFormState,
  formData: FormData,
): Promise<AdminFormState> {
  await requireAdmin();

  const parsed = aboutPageSchema.safeParse({
    heroTitle: text(formData, "heroTitle"),
    heroLede: text(formData, "heroLede"),
    approachEyebrow: text(formData, "approachEyebrow"),
    approachTitle: text(formData, "approachTitle"),
    approachDescription: text(formData, "approachDescription"),
    approachCapabilitiesText: text(formData, "approachCapabilitiesText"),
    teamEyebrow: text(formData, "teamEyebrow"),
    teamTitle: text(formData, "teamTitle"),
    teamCtaLabel: text(formData, "teamCtaLabel"),
    teamCtaHref: text(formData, "teamCtaHref"),
    historyTitle: text(formData, "historyTitle"),
    historyTitleMobile: text(formData, "historyTitleMobile"),
    historyCtaLabel: text(formData, "historyCtaLabel"),
    historyCtaHref: text(formData, "historyCtaHref"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const workImages = parseJsonArray(
    text(formData, "workImagesText"),
    aboutImageSchema,
  );
  const approachFeatures = parseJsonArray(
    text(formData, "approachFeaturesText"),
    aboutFeatureSchema,
  );
  const teamImages = parseJsonArray(
    text(formData, "teamImagesText"),
    aboutImageSchema,
  );
  const historyImages = parseJsonArray(
    text(formData, "historyImagesText"),
    aboutImageSchema,
  );

  if (
    !workImages ||
    !approachFeatures ||
    !teamImages ||
    !historyImages
  ) {
    return {
      status: "error",
      message:
        "Check the image lists and feature cards. Every image needs a photo, and feature cards also need a title and description.",
      fieldErrors: {
        ...(workImages ? {} : { workImagesText: ["Invalid image list."] }),
        ...(approachFeatures
          ? {}
          : { approachFeaturesText: ["Invalid feature data."] }),
        ...(teamImages ? {} : { teamImagesText: ["Invalid image list."] }),
        ...(historyImages
          ? {}
          : { historyImagesText: ["Invalid image list."] }),
      },
    };
  }

  const approachCapabilities = Array.from(
    new Set(
      parsed.data.approachCapabilitiesText
        .split(/\r?\n|,/)
        .map((value) => value.trim())
        .filter(Boolean),
    ),
  ).slice(0, 12);

  const data = {
    heroTitle: parsed.data.heroTitle,
    heroLede: parsed.data.heroLede,
    workImages: workImages.slice(0, 12) as unknown as Prisma.InputJsonValue,
    approachEyebrow: parsed.data.approachEyebrow,
    approachTitle: parsed.data.approachTitle,
    approachDescription: parsed.data.approachDescription,
    approachFeatures:
      approachFeatures.slice(0, 4) as unknown as Prisma.InputJsonValue,
    approachCapabilities:
      approachCapabilities as unknown as Prisma.InputJsonValue,
    teamEyebrow: parsed.data.teamEyebrow,
    teamTitle: parsed.data.teamTitle,
    teamCtaLabel: parsed.data.teamCtaLabel,
    teamCtaHref: parsed.data.teamCtaHref,
    teamImages: teamImages.slice(0, 12) as unknown as Prisma.InputJsonValue,
    historyTitle: parsed.data.historyTitle,
    historyTitleMobile: parsed.data.historyTitleMobile,
    historyCtaLabel: parsed.data.historyCtaLabel,
    historyCtaHref: parsed.data.historyCtaHref,
    historyImages:
      historyImages.slice(0, 8) as unknown as Prisma.InputJsonValue,
  };

  try {
    await prisma.aboutPageContent.upsert({
      where: { id: 1 },
      create: { id: 1, ...data },
      update: data,
    });
  } catch (error) {
    console.error("saveAboutPageContent", error);
    return {
      status: "error",
      message:
        "The about page could not be saved. Check the database connection and try again.",
    };
  }

  revalidateContent(CACHE_TAGS.about);
  revalidatePath("/about-us");
  revalidatePath("/admin/about-page");
  redirect("/admin/about-page?saved=1");
}

export async function saveHomePageContent(
  _state: AdminFormState,
  formData: FormData,
): Promise<AdminFormState> {
  await requireAdmin();

  const parsed = homePageSchema.safeParse({
    heroTitle: text(formData, "heroTitle"),
    heroDescription: text(formData, "heroDescription"),
    heroPrimaryLabel: text(formData, "heroPrimaryLabel"),
    heroPrimaryHref: text(formData, "heroPrimaryHref"),
    heroSecondaryLabel: text(formData, "heroSecondaryLabel"),
    heroSecondaryHref: text(formData, "heroSecondaryHref"),
    aboutIntro: text(formData, "aboutIntro"),
    aboutCtaLabel: text(formData, "aboutCtaLabel"),
    aboutCtaHref: text(formData, "aboutCtaHref"),
    servicesLabel: text(formData, "servicesLabel"),
    servicesCtaLabel: text(formData, "servicesCtaLabel"),
    servicesCtaHref: text(formData, "servicesCtaHref"),
    portfolioTitle: text(formData, "portfolioTitle"),
    portfolioCtaLabel: text(formData, "portfolioCtaLabel"),
    portfolioCtaHref: text(formData, "portfolioCtaHref"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const heroGallery = parseJsonArray(
    text(formData, "heroGalleryText"),
    heroGalleryItemSchema,
  );
  const aboutFeatures = parseJsonArray(
    text(formData, "aboutFeaturesText"),
    homeFeatureSchema,
  );

  if (!heroGallery || !aboutFeatures) {
    return {
      status: "error",
      message:
        "Check the hero gallery and about features. Every card needs an image, and feature cards also need a title and description.",
      fieldErrors: {
        ...(heroGallery ? {} : { heroGalleryText: ["Invalid gallery data."] }),
        ...(aboutFeatures
          ? {}
          : { aboutFeaturesText: ["Invalid feature data."] }),
      },
    };
  }

  const data = {
    ...parsed.data,
    heroGallery: heroGallery as unknown as Prisma.InputJsonValue,
    aboutFeatures: aboutFeatures as unknown as Prisma.InputJsonValue,
  };

  try {
    await prisma.homePageContent.upsert({
      where: { id: 1 },
      create: { id: 1, ...data },
      update: data,
    });
  } catch (error) {
    console.error("saveHomePageContent", error);
    return {
      status: "error",
      message:
        "The home page could not be saved. Check the database connection and try again.",
    };
  }

  revalidateContent(CACHE_TAGS.home);
  revalidatePath("/");
  revalidatePath("/admin/home-page");
  redirect("/admin/home-page?saved=1");
}

export async function saveSiteSettings(
  _state: AdminFormState,
  formData: FormData,
): Promise<AdminFormState> {
  await requireAdmin();

  const parsed = siteSettingsSchema.safeParse({
    footerTagline: text(formData, "footerTagline"),
    footerEmail: text(formData, "footerEmail"),
    footerPhone: text(formData, "footerPhone"),
    footerBigText: text(formData, "footerBigText"),
    footerBigTextHref: text(formData, "footerBigTextHref"),
    footerPoweredBy: text(formData, "footerPoweredBy"),
    footerCopyright: text(formData, "footerCopyright"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const quickLinks = parseJsonArray(
    text(formData, "quickLinksText"),
    footerLinkSchema,
  );
  const legalLinks = parseJsonArray(
    text(formData, "legalLinksText"),
    footerLinkSchema,
  );
  const socialLinks = parseJsonArray(
    text(formData, "socialLinksText"),
    socialLinkSchema,
  );

  if (!quickLinks || !legalLinks || !socialLinks) {
    return {
      status: "error",
      message:
        "Check the footer links. Every row needs a label and link, and social URLs must start with http:// or https://.",
      fieldErrors: {
        ...(quickLinks ? {} : { quickLinksText: ["Invalid links data."] }),
        ...(legalLinks ? {} : { legalLinksText: ["Invalid links data."] }),
        ...(socialLinks
          ? {}
          : { socialLinksText: ["Invalid social links data."] }),
      },
    };
  }

  const data = {
    ...parsed.data,
    quickLinks: quickLinks as unknown as Prisma.InputJsonValue,
    legalLinks: legalLinks as unknown as Prisma.InputJsonValue,
    socialLinks: socialLinks as unknown as Prisma.InputJsonValue,
  };

  try {
    await prisma.siteSettings.upsert({
      where: { id: 1 },
      create: { id: 1, ...data },
      update: data,
    });
  } catch (error) {
    console.error("saveSiteSettings", error);
    return {
      status: "error",
      message:
        "The footer settings could not be saved. Check the database connection and try again.",
    };
  }

  revalidateContent(CACHE_TAGS.settings);
  revalidatePath("/", "layout");
  revalidatePath("/admin/footer");
  redirect("/admin/footer?saved=1");
}
