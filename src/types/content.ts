import type { TeamDetailItem } from "@/types/team-dt";

export type PublicTeamMember = {
  id: number;
  slug: string;
  name: string;
  role: string;
  image: string;
  description: string;
  details: TeamDetailItem[];
  skills: string[];
};

export type PublicPortfolioProject = {
  id: number;
  slug: string;
  title: string;
  subtitle: string | null;
  year: string | null;
  image: string;
  tags: string[];
  filterCategory: string[];
  category: string | null;
  homeOrder: number | null;
  gridOrder: number | null;
};

export type PublicFaq = {
  id: number;
  question: string;
  answer: string;
};
