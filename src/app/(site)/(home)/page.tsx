import { Metadata } from "next";

import CreativeAgencyAbout from "@/components/about/CreativeAgencyAbout";
import CreativeAgencyHero from "@/components/hero/CreativeAgencyHero";
import CreativeAgencyPortfolio from "@/components/portfolio/CreativeAgencyPortfolio";
import CreativeAgencyService from "@/components/service/CreativeAgencyService";
import { getHomePortfolio, getServices } from "@/lib/content";

export const metadata: Metadata = {
  title: "Creative Studio",
};

export default async function HomePage() {
  const [services, projects] = await Promise.all([
    getServices(),
    getHomePortfolio(),
  ]);

  return (
    <main>
      <CreativeAgencyHero />
      <CreativeAgencyAbout />
      <CreativeAgencyService services={services.slice(0, 6)} />
      <CreativeAgencyPortfolio projects={projects} />
    </main>
  );
}
