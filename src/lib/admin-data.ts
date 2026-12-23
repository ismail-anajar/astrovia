import "server-only";

import { defaultAboutPageContent } from "@/data/about-page-data";
import { defaultHomePageContent } from "@/data/home-page-data";
import { defaultSiteSettings } from "@/data/site-settings-data";
import { prisma } from "@/lib/prisma";
import {
  normalizeAboutPageContent,
  normalizeHomePageContent,
  normalizeSiteSettings,
} from "@/lib/site-content";
import { parseTeamDetails, parseTeamSkillTags } from "@/lib/team-content";
import type {
  AboutPageContent,
  HomePageContent,
  SiteSettings,
} from "@/types/site-content";

export async function getAdminServices() {
  return prisma.service.findMany({
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
  });
}

export async function getAdminServiceOptions() {
  return prisma.service.findMany({
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    select: { slug: true, title: true },
  });
}

export async function getAdminServicesPageContent() {
  return prisma.servicesPageContent.findUnique({ where: { id: 1 } });
}

export async function getAdminHomePageContent(): Promise<HomePageContent | null> {
  const row = await prisma.homePageContent.findUnique({ where: { id: 1 } });
  return row ? normalizeHomePageContent(row, defaultHomePageContent) : null;
}

export async function getAdminAboutPageContent(): Promise<AboutPageContent | null> {
  const row = await prisma.aboutPageContent.findUnique({ where: { id: 1 } });
  return row ? normalizeAboutPageContent(row, defaultAboutPageContent) : null;
}

export async function getAdminSiteSettings(): Promise<SiteSettings | null> {
  const row = await prisma.siteSettings.findUnique({ where: { id: 1 } });
  return row ? normalizeSiteSettings(row, defaultSiteSettings) : null;
}

export async function getAdminService(id: number) {
  return prisma.service.findUnique({ where: { id } });
}

export async function getAdminTeamMembers() {
  return prisma.teamMember.findMany({
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    select: {
      id: true,
      slug: true,
      name: true,
      role: true,
      image: true,
      sortOrder: true,
      published: true,
    },
  });
}

export async function getAdminTeamMember(id: number) {
  const row = await prisma.teamMember.findUnique({
    where: { id },
    select: {
      id: true,
      slug: true,
      name: true,
      role: true,
      image: true,
      imageKey: true,
      description: true,
      details: true,
      skills: true,
      sortOrder: true,
      published: true,
    },
  });
  if (!row) return null;

  return {
    ...row,
    details: parseTeamDetails(row.details),
    skills: parseTeamSkillTags(row.skills),
  };
}

export async function getAdminPortfolioProjects() {
  return prisma.portfolioProject.findMany({
    orderBy: [{ gridOrder: "asc" }, { homeOrder: "asc" }, { id: "asc" }],
  });
}

export async function getAdminPortfolioProject(id: number) {
  return prisma.portfolioProject.findUnique({ where: { id } });
}

export async function getAdminFaqs() {
  return prisma.faq.findMany({
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
  });
}

export async function getAdminFaq(id: number) {
  return prisma.faq.findUnique({ where: { id } });
}

export async function getAdminInquiries() {
  return prisma.inquiry.findMany({
    orderBy: { createdAt: "desc" },
  });
}

export async function getAdminInquiry(id: number) {
  return prisma.inquiry.findUnique({ where: { id } });
}

export async function getNewInquiryCount() {
  return prisma.inquiry.count({ where: { status: "NEW" } });
}

export async function getAdminCounts() {
  const [services, team, portfolio, faqs, inquiries, newInquiries] =
    await Promise.all([
      prisma.service.count(),
      prisma.teamMember.count(),
      prisma.portfolioProject.count(),
      prisma.faq.count(),
      prisma.inquiry.count(),
      prisma.inquiry.count({ where: { status: "NEW" } }),
    ]);

  return { services, team, portfolio, faqs, inquiries, newInquiries };
}
