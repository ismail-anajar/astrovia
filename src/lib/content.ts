import "server-only";

import { unstable_cache } from "next/cache";

import { Prisma } from "@/generated/prisma/client";
import servicesData from "@/data/service-data";
import { CACHE_KEYS, CACHE_TAGS } from "@/lib/cache-tags";
import { prisma } from "@/lib/prisma";
import { resolveServiceDetailContent } from "@/lib/service-detail-content";
import type {
  PublicFaq,
  PublicPortfolioProject,
  PublicTeamMember,
} from "@/types/content";
import type { ServiceDetail } from "@/types/service-detail-dt";
import type { serviceDT } from "@/types/service-dt";
import type { TeamDetailItem, TeamSkill } from "@/types/team-dt";
import portfolioProjects, { getPortfolioProject } from "@/data/portfolio-projects";
import type { PortfolioProject } from "@/types/portfolio-project-dt";

type ServiceRecord = {
  id: number;
  slug: string;
  title: string;
  description: string;
  image: string | null;
  detailContent: Prisma.JsonValue | null;
};

export type ServicesPageContent = {
  introTitle: string;
  scrollLabel: string;
  bannerImage: string;
  bannerAlt: string;
  sectionTitle: string;
  galleryTitle: string;
  galleryLink: string;
  galleryLinkLabel: string;
  galleryImages: string[];
};

export const defaultServicesPageContent: ServicesPageContent = {
  introTitle:
    "We bring ideas to life through design, technology, and content",
  scrollLabel: "scroll to explore",
  bannerImage: "/assets/img/banner/services-banner.png",
  bannerAlt: "BMD branded delivery van wrapped in the new identity",
  sectionTitle:
    "Not just websites. Not just campaigns.\nAt Astrovia, we craft digital journeys\nwith purpose in every pixel.",
  galleryTitle: "Explore\nThe Portfolio",
  galleryLink: "/portfolio",
  galleryLinkLabel: "Discover Now",
  galleryImages: [],
};

const getCachedServicesPageContent = unstable_cache(
  async (): Promise<ServicesPageContent> => {
    try {
      const row = await prisma.servicesPageContent.findUnique({
        where: { id: 1 },
      });
      if (!row) return defaultServicesPageContent;

      const galleryImages = Array.isArray(row.galleryImages)
        ? row.galleryImages.filter(
            (image): image is string => typeof image === "string",
          )
        : [];

      return {
        introTitle: row.introTitle,
        scrollLabel: row.scrollLabel,
        bannerImage: row.bannerImage ?? defaultServicesPageContent.bannerImage,
        bannerAlt: row.bannerAlt,
        sectionTitle: row.sectionTitle,
        galleryTitle: row.galleryTitle,
        galleryLink: row.galleryLink,
        galleryLinkLabel: row.galleryLinkLabel,
        galleryImages,
      };
    } catch (error) {
      console.warn(
        "Could not load services page content from the database; using defaults.",
        error,
      );
      return defaultServicesPageContent;
    }
  },
  [CACHE_KEYS.services],
  { tags: [CACHE_TAGS.services], revalidate: 3600 },
);

const getCachedServiceRecords = unstable_cache(
  async (): Promise<ServiceRecord[]> => {
    try {
      return await prisma.service.findMany({
        where: { published: true },
        orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
        select: {
          id: true,
          slug: true,
          title: true,
          description: true,
          image: true,
          detailContent: true,
        },
      });
    } catch (error) {
      // Keep builds and previews working if the database is unreachable.
      console.warn(
        "Could not load services from the database; using static data.",
        error,
      );

      return servicesData.map((service) => ({
        id: service.id,
        slug: service.slug,
        title: service.title,
        description: service.description,
        image: service.image ?? null,
        detailContent: null,
      }));
    }
  },
  [CACHE_KEYS.services],
  { tags: [CACHE_TAGS.services], revalidate: 3600 },
);

const getCachedTeam = unstable_cache(
  async (): Promise<PublicTeamMember[]> => {
    const rows = await prisma.teamMember.findMany({
      where: { published: true },
      orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
      select: {
        id: true,
        slug: true,
        name: true,
        role: true,
        image: true,
        phone: true,
        email: true,
        description: true,
        details: true,
        experience: true,
        skills: true,
      },
    });

    return rows.map((row) => ({
      ...row,
      details: parseDetails(row.details),
      experience: parseStrings(row.experience),
      skills: parseSkills(row.skills),
    }));
  },
  [CACHE_KEYS.team],
  { tags: [CACHE_TAGS.team], revalidate: 3600 },
);

const getCachedPortfolio = unstable_cache(
  async (): Promise<PublicPortfolioProject[]> => {
    return prisma.portfolioProject.findMany({
      where: { published: true },
      orderBy: { id: "asc" },
      select: {
        id: true,
        slug: true,
        title: true,
        subtitle: true,
        year: true,
        image: true,
        tags: true,
        filterCategory: true,
        category: true,
        homeOrder: true,
        gridOrder: true,
      },
    });
  },
  [CACHE_KEYS.portfolio],
  { tags: [CACHE_TAGS.portfolio], revalidate: 3600 },
);

const getCachedPortfolioDetails = unstable_cache(
  async (): Promise<PortfolioProject[]> => {
    try {
      const rows = await prisma.portfolioProject.findMany({
        where: { published: true },
        orderBy: { gridOrder: "asc" },
        select: {
          slug: true,
          title: true,
          subtitle: true,
          year: true,
          image: true,
          category: true,
          tags: true,
          detailContent: true,
        },
      });

      return rows.map((row) => {
        const fallback = getPortfolioProject(row.slug);
        const detail = isPortfolioDetail(row.detailContent)
          ? (row.detailContent as unknown as Partial<PortfolioProject>)
          : null;

        if (detail) {
          return {
            slug: row.slug,
            title: detail.title || row.title,
            client: detail.client || row.title,
            category: detail.category || row.category || "",
            filters: detail.filters || [],
            year: detail.year || row.year || "",
            location: detail.location || "",
            accent: detail.accent || "#ff3b3b",
            summary: detail.summary || row.subtitle || "",
            description: detail.description?.length
              ? detail.description
              : fallback?.description || [],
            services: detail.services?.length
              ? detail.services
              : row.tags,
            deliverables: detail.deliverables || fallback?.deliverables || [],
            cover: {
              src: row.image,
              width: detail.cover?.width || 1600,
              height: detail.cover?.height || 1000,
              alt: detail.cover?.alt || row.title,
            },
            gallery: detail.gallery || fallback?.gallery || [],
          };
        }

        return (
          fallback || {
            slug: row.slug,
            title: row.title,
            client: row.title,
            category: row.category || "",
            filters: [],
            year: row.year || "",
            location: "",
            accent: "#ff3b3b",
            summary: row.subtitle || "",
            description: [],
            services: row.tags,
            deliverables: [],
            cover: {
              src: row.image,
              width: 1600,
              height: 1000,
              alt: row.title,
            },
            gallery: [],
          }
        );
      });
    } catch (error) {
      console.warn(
        "Could not load portfolio details from the database; using static data.",
        error,
      );
      return portfolioProjects;
    }
  },
  [CACHE_KEYS.portfolio],
  { tags: [CACHE_TAGS.portfolio], revalidate: 3600 },
);

const getCachedFaqs = unstable_cache(
  async (): Promise<PublicFaq[]> => {
    return prisma.faq.findMany({
      where: { published: true },
      orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
      select: { id: true, question: true, answer: true },
    });
  },
  [CACHE_KEYS.faqs],
  { tags: [CACHE_TAGS.faqs], revalidate: 3600 },
);

function toServiceDetail(record: ServiceRecord, position: number): ServiceDetail {
  const content = resolveServiceDetailContent({
    ...record,
    index: String(position + 1).padStart(2, "0"),
  });

  return { ...content, slug: record.slug, name: record.title };
}

export async function getServiceList(): Promise<serviceDT[]> {
  const records = await getCachedServiceRecords();

  return records.map((record) => ({
    id: record.id,
    slug: record.slug,
    title: record.title,
    description: record.description,
    image: record.image ?? undefined,
  }));
}

export async function getServicesPageContent(): Promise<ServicesPageContent> {
  return getCachedServicesPageContent();
}

export async function getServiceDetails(): Promise<ServiceDetail[]> {
  const records = await getCachedServiceRecords();
  return records.map(toServiceDetail);
}

export async function getServiceDetailBySlug(
  slug: string,
): Promise<ServiceDetail | null> {
  const services = await getServiceDetails();
  return services.find((service) => service.slug === slug) ?? null;
}

export async function getTeamMembers(): Promise<PublicTeamMember[]> {
  return getCachedTeam();
}

export async function getTeamMemberById(
  id: number,
): Promise<PublicTeamMember | null> {
  if (!Number.isSafeInteger(id)) return null;
  const members = await getCachedTeam();
  return members.find((member) => member.id === id) ?? null;
}

export async function getTeamMemberBySlug(
  slug: string,
): Promise<PublicTeamMember | null> {
  const members = await getCachedTeam();
  return members.find((member) => member.slug === slug) ?? null;
}

export async function getHomePortfolio(): Promise<PublicPortfolioProject[]> {
  const projects = await getCachedPortfolio();
  return projects
    .filter((project) => project.homeOrder !== null)
    .sort((a, b) => (a.homeOrder ?? 0) - (b.homeOrder ?? 0))
    .slice(0, 4);
}

export async function getGridPortfolio(): Promise<PublicPortfolioProject[]> {
  const projects = await getCachedPortfolio();
  return projects
    .filter((project) => project.gridOrder !== null)
    .sort((a, b) => (a.gridOrder ?? 0) - (b.gridOrder ?? 0));
}

export async function getPortfolioById(
  id: number,
): Promise<PublicPortfolioProject | null> {
  if (!Number.isSafeInteger(id)) return null;
  const projects = await getCachedPortfolio();
  return projects.find((project) => project.id === id) ?? null;
}

export async function getPortfolioDetails(): Promise<PortfolioProject[]> {
  return getCachedPortfolioDetails();
}

export async function getPortfolioDetailBySlug(
  slug: string,
): Promise<PortfolioProject | null> {
  const projects = await getPortfolioDetails();
  return projects.find((project) => project.slug === slug) ?? null;
}

export async function getFaqs(): Promise<PublicFaq[]> {
  return getCachedFaqs();
}

function isPortfolioDetail(value: Prisma.JsonValue): boolean {
  return Boolean(value && typeof value === "object" && !Array.isArray(value));
}

function parseDetails(value: Prisma.JsonValue): TeamDetailItem[] {
  if (!Array.isArray(value)) return [];

  return value.flatMap((item) => {
    if (
      item &&
      typeof item === "object" &&
      !Array.isArray(item) &&
      typeof item.label === "string" &&
      typeof item.value === "string"
    ) {
      return [{ label: item.label, value: item.value }];
    }
    return [];
  });
}

function parseStrings(value: Prisma.JsonValue): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string");
}

function parseSkills(value: Prisma.JsonValue): TeamSkill[] {
  if (!Array.isArray(value)) return [];

  return value.flatMap((item) => {
    if (
      item &&
      typeof item === "object" &&
      !Array.isArray(item) &&
      typeof item.title === "string" &&
      typeof item.value === "number"
    ) {
      return [{ title: item.title, value: item.value }];
    }
    return [];
  });
}
