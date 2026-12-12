"use server";

import { headers } from "next/headers";
import { z } from "zod";

import { prisma } from "@/lib/prisma";
import { hashIp } from "@/lib/security";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;

export type InquiryFormState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: Record<string, string[]>;
};

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(120),
  email: z.string().trim().email("Enter a valid email address").max(200),
  company: z.string().trim().max(160).optional(),
  website: z.string().trim().max(300).optional(),
  interests: z
    .array(z.string().trim().min(1))
    .min(1, "Select at least one interest"),
  budget: z.string().trim().min(1, "Please select a budget").max(40),
  exact: z.string().trim().max(120).optional(),
  timeline: z.string().trim().max(160).optional(),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(5000),
  honeypot: z.string().optional(),
});

const teamSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(120),
  email: z.string().trim().email("Enter a valid email address").max(200),
  website: z.string().trim().max(300).optional(),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(5000),
  honeypot: z.string().optional(),
});

export async function submitInquiry(
  _state: InquiryFormState,
  formData: FormData,
): Promise<InquiryFormState> {
  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    company: formData.get("company") ?? undefined,
    website: formData.get("website") ?? undefined,
    interests: formData.getAll("interests"),
    budget: formData.get("budget"),
    exact: formData.get("exact") ?? undefined,
    timeline: formData.get("timeline") ?? undefined,
    message: formData.get("message"),
    honeypot: formData.get("honeypot") ?? undefined,
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  if (parsed.data.honeypot) {
    return { status: "success", message: "Message sent successfully!" };
  }

  const ipHash = await getRequestIpHash();

  if (ipHash && (await isRateLimited(ipHash))) {
    return {
      status: "error",
      message: "Too many messages. Please try again in a few minutes.",
    };
  }

  await prisma.inquiry.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      company: parsed.data.company || null,
      website: parsed.data.website || null,
      interests: parsed.data.interests,
      budget: parsed.data.budget,
      exact: parsed.data.exact || null,
      timeline: parsed.data.timeline || null,
      message: parsed.data.message,
      ipHash,
    },
  });

  return { status: "success", message: "Message sent successfully!" };
}

export async function submitTeamInquiry(
  _state: InquiryFormState,
  formData: FormData,
): Promise<InquiryFormState> {
  const parsed = teamSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    website: formData.get("website") ?? undefined,
    message: formData.get("message"),
    honeypot: formData.get("honeypot") ?? undefined,
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  if (parsed.data.honeypot) {
    return { status: "success", message: "Message sent successfully!" };
  }

  const ipHash = await getRequestIpHash();

  if (ipHash && (await isRateLimited(ipHash))) {
    return {
      status: "error",
      message: "Too many messages. Please try again in a few minutes.",
    };
  }

  await prisma.inquiry.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      website: parsed.data.website || null,
      interests: [],
      budget: "Not specified",
      message: parsed.data.message,
      ipHash,
    },
  });

  return { status: "success", message: "Message sent successfully!" };
}

async function getRequestIpHash(): Promise<string | null> {
  const headerList = await headers();
  const forwardedFor = headerList.get("x-forwarded-for");
  const ip =
    forwardedFor?.split(",")[0]?.trim() ||
    headerList.get("x-real-ip")?.trim() ||
    null;

  return ip ? hashIp(ip) : null;
}

async function isRateLimited(ipHash: string): Promise<boolean> {
  const count = await prisma.inquiry.count({
    where: {
      ipHash,
      createdAt: {
        gte: new Date(Date.now() - RATE_LIMIT_WINDOW_MS),
      },
    },
  });

  return count >= RATE_LIMIT_MAX;
}
