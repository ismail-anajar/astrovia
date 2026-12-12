import "server-only";

import { unstable_cache } from "next/cache";

import { Prisma } from "@/generated/prisma/client";
import { CACHE_KEYS, CACHE_TAGS } from "@/lib/cache-tags";
import { prisma } from "@/lib/prisma";
import type {
  PublicFaq,
  PublicPortfolioProject,
  PublicService,
  PublicTeamMember,
} from "@/types/content";
import type { TeamDetailItem, TeamSkill } from "@/types/team-dt";

const getCachedServices = unstable_cache(
  async (): Promise<PublicService[]> => {
    return prisma.service.findMany({
      where: { published: true },
      orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
      select: {
        id: true,
        slug: true,
        title: true,
        description: true,
        image: true,
      },
    });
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

export async function getServices(): Promise<PublicService[]> {
  return getCachedServices();
}

export async function getServiceById(
  id: number,
): Promise<PublicService | null> {
  if (!Number.isSafeInteger(id)) return null;
  const services = await getCachedServices();
  return services.find((service) => service.id === id) ?? null;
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

export async function getFaqs(): Promise<PublicFaq[]> {
  return getCachedFaqs();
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
