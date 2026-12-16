import PortfolioBreadcrumb from "@/components/breadcrumb/PortfolioBreadcrumb";
import JsonLd from "@/components/seo/JsonLd";
import PageAnimations from "@/components/shared/animation/PageAnimations";
import { getGridPortfolio, getPortfolioDetails, getServiceList } from "@/lib/content";
import { richTextToPlainText } from "@/lib/rich-text";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, itemListSchema, webPageSchema } from "@/lib/schema";
import PortfolioColThree from "@/components/portfolio/PortfolioColThree";

export const metadata = pageMetadata({
  title: "Selected Work & Case Studies",
  description:
    "Explore selected brand identities, campaigns, websites, and digital products created by Astrovia Agency for clients worldwide.",
  path: "/portfolio",
  keywords: [
    "branding portfolio",
    "web design portfolio",
    "creative agency case studies",
    "brand identity projects",
    "Astrovia Agency work",
  ],
});

const buildStructuredData = (projects: Awaited<ReturnType<typeof getPortfolioDetails>>) => [
  webPageSchema({
    type: "CollectionPage",
    name: "Astrovia Agency selected work",
    description:
      "Brand identities, campaigns, websites, and digital products created by Astrovia Agency.",
    path: "/portfolio",
  }),
  itemListSchema(
    "Selected client work",
    "/portfolio",
    projects.map((project) => ({
      name: project.title,
      path: `/portfolio/${project.slug}`,
      description: richTextToPlainText(project.summary),
      type: "CreativeWork",
      image: project.cover.src,
    })),
  ),
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Portfolio", path: "/portfolio" },
  ]),
];

const PortfolioPage = async () => {
  const [gridProjects, detailProjects, services] = await Promise.all([
  getGridPortfolio(),
  getPortfolioDetails(),
  getServiceList(),
  ]);
  const detailBySlug = new Map(
    detailProjects.map((project) => [project.slug, project]),
  );
  const projects = gridProjects.map((project) => {
    const detail = detailBySlug.get(project.slug);
    return (
      detail ?? {
        slug: project.slug,
        title: project.title,
        client: project.title,
        category: project.category ?? "",
        filters: project.filterCategory,
        accent: "#ff3b3b",
        summary: project.subtitle ?? "",
        description: [],
        services: project.tags,
        deliverables: [],
        cover: {
          src: project.image,
          width: 1600,
          height: 1000,
          alt: project.title,
        },
        gallery: [],
      }
    );
  });
  const structuredData = buildStructuredData(projects);
  const filterOptions = services.map((service) => ({
    key: service.slug,
    label: service.title,
  }));

  return (
    <main>
      <JsonLd data={structuredData} />
      <PortfolioBreadcrumb />
      <PortfolioColThree projects={projects} filterOptions={filterOptions} />
      <PageAnimations />
    </main>
  );
};

export default PortfolioPage;
