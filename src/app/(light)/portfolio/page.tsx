import PortfolioBreadcrumb from "@/components/breadcrumb/PortfolioBreadcrumb";
import JsonLd from "@/components/seo/JsonLd";
import PortfolioArea from "@/components/portfolio/PortfolioArea";
import portfolioProjects from "@/data/portfolio-projects";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, itemListSchema, webPageSchema } from "@/lib/schema";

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

const structuredData = [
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
        portfolioProjects.map((project) => ({
            name: project.title,
            path: `/portfolio/${project.slug}`,
            description: project.summary,
            type: "CreativeWork",
            image: project.cover.src,
        }))
    ),
    breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Portfolio", path: "/portfolio" },
    ]),
];

const PortfolioPage = () => {
    return (
        <main>
            <JsonLd data={structuredData} />
            <PortfolioBreadcrumb />
            <PortfolioArea />
        </main>
    );
};

export default PortfolioPage;
