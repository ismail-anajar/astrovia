import "server-only";

import { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import type { TeamDetailItem, TeamSkill } from "@/types/team-dt";

export async function getAdminServices() {
  return prisma.service.findMany({
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
  });
}

export async function getAdminServicesPageContent() {
  return prisma.servicesPageContent.findUnique({ where: { id: 1 } });
}

export async function getAdminService(id: number) {
  return prisma.service.findUnique({ where: { id } });
}

export async function getAdminTeamMembers() {
  const rows = await prisma.teamMember.findMany({
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
  });

  return rows.map((row) => ({
    ...row,
    details: parseDetails(row.details),
    experience: parseStrings(row.experience),
    skills: parseSkills(row.skills),
  }));
}

export async function getAdminTeamMember(id: number) {
  const row = await prisma.teamMember.findUnique({ where: { id } });
  if (!row) return null;

  return {
    ...row,
    details: parseDetails(row.details),
    experience: parseStrings(row.experience),
    skills: parseSkills(row.skills),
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
