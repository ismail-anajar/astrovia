import type { SocialPlatform } from "@/types/site-content";

export const SOCIAL_PLATFORMS = [
  "behance",
  "dribbble",
  "facebook",
  "instagram",
  "linkedin",
  "tiktok",
  "twitter",
  "x",
  "youtube",
  "website",
] as const satisfies readonly SocialPlatform[];

export const SOCIAL_PLATFORM_LABELS: Record<SocialPlatform, string> = {
  behance: "Behance",
  dribbble: "Dribbble",
  facebook: "Facebook",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  tiktok: "TikTok",
  twitter: "Twitter",
  x: "X",
  youtube: "YouTube",
  website: "Website",
};

export function socialLabel(platform: SocialPlatform): string {
  return SOCIAL_PLATFORM_LABELS[platform] ?? "Profile";
}
