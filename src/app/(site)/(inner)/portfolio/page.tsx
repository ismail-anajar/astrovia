import { Metadata } from "next";

import PortfolioBreadcrumb from "@/components/breadcrumb/PortfolioBreadcrumb";
import PortfolioArea from "@/components/portfolio/PortfolioArea";
import { getGridPortfolio } from "@/lib/content";

export const metadata: Metadata = {
  title: "Portfolio",
};

export default async function PortfolioPage() {
  const projects = await getGridPortfolio();

  return (
    <main>
      <PortfolioBreadcrumb />
      <PortfolioArea projects={projects} />
    </main>
  );
}
