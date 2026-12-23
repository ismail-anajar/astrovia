import type { Prisma } from "@/generated/prisma/client";
import { SOCIAL_PLATFORMS } from "@/lib/social";
import type {
  AboutPageContent,
  AboutPageFeature,
  AboutPageImage,
  FooterLink,
  HeroGalleryItem,
  HomeFeature,
  HomePageContent,
  SiteSettings,
  SocialLink,
  SocialPlatform,
} from "@/types/site-content";

type HomePageRow = Omit<HomePageContent, "heroGallery" | "aboutFeatures"> & {
  heroGallery: Prisma.JsonValue | null;
  aboutFeatures: Prisma.JsonValue | null;
};

type AboutPageRow = Omit<
  AboutPageContent,
  | "workImages"
  | "approachFeatures"
  | "approachCapabilities"
  | "teamImages"
  | "historyImages"
> & {
  workImages: Prisma.JsonValue | null;
  approachFeatures: Prisma.JsonValue | null;
  approachCapabilities: Prisma.JsonValue | null;
  teamImages: Prisma.JsonValue | null;
  historyImages: Prisma.JsonValue | null;
};

type SiteSettingsRow = Omit<
  SiteSettings,
  "quickLinks" | "legalLinks" | "socialLinks"
> & {
  quickLinks: Prisma.JsonValue | null;
  legalLinks: Prisma.JsonValue | null;
  socialLinks: Prisma.JsonValue | null;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === "object" && !Array.isArray(value));
}

function readString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function parseHeroGallery(
  value: Prisma.JsonValue | null,
): HeroGalleryItem[] | null {
  if (!Array.isArray(value)) return null;

  return value.flatMap((item) => {
    if (!isRecord(item)) return [];
    const src = readString(item.src);
    if (!src) return [];
    return [
      {
        src,
        alt: readString(item.alt),
        href: readString(item.href) || "/portfolio",
      },
    ];
  });
}

export function parseHomeFeatures(
  value: Prisma.JsonValue | null,
): HomeFeature[] | null {
  if (!Array.isArray(value)) return null;

  return value.flatMap((item) => {
    if (!isRecord(item)) return [];
    const title = readString(item.title);
    if (!title) return [];
    return [
      {
        title,
        description: readString(item.description),
        image: readString(item.image),
      },
    ];
  });
}

export function parseAboutImages(
  value: Prisma.JsonValue | null,
): AboutPageImage[] | null {
  if (!Array.isArray(value)) return null;

  return value.flatMap((item) => {
    if (!isRecord(item)) return [];
    const src = readString(item.src);
    if (!src) return [];
    return [{ src, alt: readString(item.alt) }];
  });
}

export function parseAboutFeatures(
  value: Prisma.JsonValue | null,
): AboutPageFeature[] | null {
  if (!Array.isArray(value)) return null;

  return value.flatMap((item) => {
    if (!isRecord(item)) return [];
    const title = readString(item.title);
    const image = readString(item.image);
    if (!title || !image) return [];
    return [
      {
        title,
        description: readString(item.description),
        image,
      },
    ];
  });
}

export function parseAboutCapabilities(
  value: Prisma.JsonValue | null,
): string[] | null {
  if (!Array.isArray(value)) return null;

  return value
    .map((item) => (typeof item === "string" ? item.trim() : ""))
    .filter(Boolean);
}

export function parseFooterLinks(
  value: Prisma.JsonValue | null,
): FooterLink[] | null {
  if (!Array.isArray(value)) return null;

  return value.flatMap((item) => {
    if (!isRecord(item)) return [];
    const label = readString(item.label);
    const href = readString(item.href);
    if (!label || !href) return [];
    return [{ label, href }];
  });
}

export function parseSocialLinks(
  value: Prisma.JsonValue | null,
): SocialLink[] | null {
  if (!Array.isArray(value)) return null;

  return value.flatMap((item) => {
    if (!isRecord(item)) return [];
    const url = readString(item.url);
    const platform = readString(item.platform);
    if (!url) return [];
    return [
      {
        platform: SOCIAL_PLATFORMS.includes(platform as SocialPlatform)
          ? (platform as SocialPlatform)
          : "website",
        url,
      },
    ];
  });
}

function pickString(value: string | null | undefined, fallback: string): string {
  const next = value?.trim();
  return next ? next : fallback;
}

export function normalizeHomePageContent(
  row: HomePageRow,
  fallback: HomePageContent,
): HomePageContent {
  return {
    heroTitle: pickString(row.heroTitle, fallback.heroTitle),
    heroDescription: pickString(row.heroDescription, fallback.heroDescription),
    heroPrimaryLabel: pickString(
      row.heroPrimaryLabel,
      fallback.heroPrimaryLabel,
    ),
    heroPrimaryHref: pickString(row.heroPrimaryHref, fallback.heroPrimaryHref),
    heroSecondaryLabel: pickString(
      row.heroSecondaryLabel,
      fallback.heroSecondaryLabel,
    ),
    heroSecondaryHref: pickString(
      row.heroSecondaryHref,
      fallback.heroSecondaryHref,
    ),
    heroGallery:
      parseHeroGallery(row.heroGallery) ?? fallback.heroGallery,
    aboutIntro: pickString(row.aboutIntro, fallback.aboutIntro),
    aboutCtaLabel: pickString(row.aboutCtaLabel, fallback.aboutCtaLabel),
    aboutCtaHref: pickString(row.aboutCtaHref, fallback.aboutCtaHref),
    aboutFeatures:
      parseHomeFeatures(row.aboutFeatures) ?? fallback.aboutFeatures,
    servicesLabel: pickString(row.servicesLabel, fallback.servicesLabel),
    servicesCtaLabel: pickString(
      row.servicesCtaLabel,
      fallback.servicesCtaLabel,
    ),
    servicesCtaHref: pickString(row.servicesCtaHref, fallback.servicesCtaHref),
    portfolioTitle: pickString(row.portfolioTitle, fallback.portfolioTitle),
    portfolioCtaLabel: pickString(
      row.portfolioCtaLabel,
      fallback.portfolioCtaLabel,
    ),
    portfolioCtaHref: pickString(
      row.portfolioCtaHref,
      fallback.portfolioCtaHref,
    ),
  };
}

export function normalizeAboutPageContent(
  row: AboutPageRow,
  fallback: AboutPageContent,
): AboutPageContent {
  return {
    heroTitle: pickString(row.heroTitle, fallback.heroTitle),
    heroLede: pickString(row.heroLede, fallback.heroLede),
    workImages: parseAboutImages(row.workImages) ?? fallback.workImages,
    approachEyebrow: pickString(row.approachEyebrow, fallback.approachEyebrow),
    approachTitle: pickString(row.approachTitle, fallback.approachTitle),
    approachDescription: pickString(
      row.approachDescription,
      fallback.approachDescription,
    ),
    approachFeatures:
      parseAboutFeatures(row.approachFeatures) ?? fallback.approachFeatures,
    approachCapabilities:
      parseAboutCapabilities(row.approachCapabilities) ??
      fallback.approachCapabilities,
    teamEyebrow: pickString(row.teamEyebrow, fallback.teamEyebrow),
    teamTitle: pickString(row.teamTitle, fallback.teamTitle),
    teamCtaLabel: pickString(row.teamCtaLabel, fallback.teamCtaLabel),
    teamCtaHref: pickString(row.teamCtaHref, fallback.teamCtaHref),
    teamImages: parseAboutImages(row.teamImages) ?? fallback.teamImages,
    historyTitle: pickString(row.historyTitle, fallback.historyTitle),
    historyTitleMobile: pickString(
      row.historyTitleMobile,
      fallback.historyTitleMobile,
    ),
    historyCtaLabel: pickString(
      row.historyCtaLabel,
      fallback.historyCtaLabel,
    ),
    historyCtaHref: pickString(row.historyCtaHref, fallback.historyCtaHref),
    historyImages:
      parseAboutImages(row.historyImages) ?? fallback.historyImages,
  };
}

export function normalizeSiteSettings(
  row: SiteSettingsRow,
  fallback: SiteSettings,
): SiteSettings {
  return {
    footerTagline: row.footerTagline ?? fallback.footerTagline,
    footerEmail: row.footerEmail ?? fallback.footerEmail,
    footerPhone: row.footerPhone ?? fallback.footerPhone,
    footerBigText: row.footerBigText ?? fallback.footerBigText,
    footerBigTextHref: row.footerBigTextHref ?? fallback.footerBigTextHref,
    footerPoweredBy: row.footerPoweredBy ?? fallback.footerPoweredBy,
    footerCopyright: row.footerCopyright ?? fallback.footerCopyright,
    quickLinks: parseFooterLinks(row.quickLinks) ?? fallback.quickLinks,
    legalLinks: parseFooterLinks(row.legalLinks) ?? fallback.legalLinks,
    socialLinks: parseSocialLinks(row.socialLinks) ?? fallback.socialLinks,
  };
}
