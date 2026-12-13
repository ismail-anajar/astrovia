import type { Prisma } from "@/generated/prisma/client";
import type { TeamDetailItem } from "@/types/team-dt";

export function parseTeamDetails(value: Prisma.JsonValue): TeamDetailItem[] {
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

export function parseTeamSkillTags(value: Prisma.JsonValue): string[] {
  if (!Array.isArray(value)) return [];

  const tags = new Set<string>();
  for (const item of value) {
    const tag =
      typeof item === "string"
        ? item.trim()
        : item &&
            typeof item === "object" &&
            !Array.isArray(item) &&
            typeof item.title === "string"
          ? item.title.trim()
          : "";

    if (tag) tags.add(tag);
  }

  return [...tags];
}
