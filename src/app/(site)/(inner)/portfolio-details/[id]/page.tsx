import { Metadata } from "next";
import { notFound } from "next/navigation";

import PortfolioDetailsThumb from "@/components/gallery/PortfolioDetailsThumb";
import PortfolioDetailsOverviewTwo from "@/components/overview/PortfolioDetailsOverviewTwo";
import PortfolioDetailsIntro from "@/components/portfolio/PortfolioDetailsIntro";
import PortfolioSingleCard from "@/components/portfolio/subComponents/PortfolioSingleCard";
import PortfolioDetailsStep from "@/components/process/PortfolioDetailsProcess";
import { getGridPortfolio, getPortfolioById } from "@/lib/content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = await getPortfolioById(Number.parseInt(id, 10));

  return { title: project ? project.title : "Portfolio Details" };
}

export default async function PortfolioDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const projectId = Number.parseInt(id, 10);
  const [project, gridProjects] = await Promise.all([
    getPortfolioById(projectId),
    getGridPortfolio(),
  ]);

  if (!project) {
    notFound();
  }

  const relatedProjects = gridProjects
    .filter((item) => item.id !== project.id)
    .slice(0, 2);

  return (
    <main>
      <PortfolioDetailsIntro project={project} />
      <PortfolioDetailsOverviewTwo />
      <PortfolioDetailsThumb />
      <PortfolioDetailsStep animateCls="reveal-text" />

      <div className="tp-portfolio-area pb-110">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="mb-25">
                <h2 className="tp-portfoliom-m-title reveal-text">Related Project</h2>
              </div>
            </div>
            {relatedProjects.map((item) => (
              <div className="col-lg-6" key={item.id}>
                <PortfolioSingleCard item={item} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
