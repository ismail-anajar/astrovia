import type { TeamDetailItem, TeamSkill } from "@/types/team-dt";

export type PublicService = {
  id: number;
  slug: string;
  title: string;
  description: string;
  image: string | null;
};

export type PublicTeamMember = {
  id: number;
  slug: string;
  name: string;
  role: string;
  image: string;
  phone: string;
  email: string;
  description: string;
  details: TeamDetailItem[];
  experience: string[];
  skills: TeamSkill[];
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
