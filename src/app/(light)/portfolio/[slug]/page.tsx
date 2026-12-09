import ProjectCoverSection from "@/components/portfolio/details/ProjectCoverSection";
import ProjectDetailHero from "@/components/portfolio/details/ProjectDetailHero";
import ProjectGallerySection from "@/components/portfolio/details/ProjectGallerySection";
import ProjectNextSection from "@/components/portfolio/details/ProjectNextSection";
import ProjectStorySection from "@/components/portfolio/details/ProjectStorySection";
import portfolioProjects, {
    getNextPortfolioProject,
    getPortfolioProject,
} from "@/data/portfolio-projects";
import { serviceDetailsData } from "@/data/service-details-data";
import JsonLd from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, creativeWorkSchema, webPageSchema } from "@/lib/schema";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type ProjectPageProps = {
    params: Promise<{ slug: string }>;
};

const projectFilterServiceMap: Record<string, string[]> = {
    branding: ["branding"],
    web: ["ui-ux-design", "development"],
    campaigns: ["social-media", "video-editing"],
};

export const generateStaticParams = () =>
    portfolioProjects.map((project) => ({ slug: project.slug }));

export async function generateMetadata({
    params,
}: ProjectPageProps): Promise<Metadata> {
    const { slug } = await params;
    const project = getPortfolioProject(slug);

    if (!project) {
        return pageMetadata({
            title: "Project Not Found",
            description: "The requested project could not be found.",
            path: `/portfolio/${slug}`,
            noIndex: true,
        });
    }

    return pageMetadata({
        title: `${project.title} — ${project.category}`,
        description: project.summary,
        path: `/portfolio/${project.slug}`,
        keywords: [
            project.client,
            project.category,
            project.location,
            ...project.services,
        ],
        image: `/assets/img/og/projects/${project.slug}.jpg`,
        imageAlt: project.cover.alt,
        imageWidth: 1200,
        imageHeight: 630,
        type: "article",
    });
}

const ProjectPage = async ({ params }: ProjectPageProps) => {
    const { slug } = await params;
    const project = getPortfolioProject(slug);

    if (!project) {
        notFound();
    }

    const projectIndex = portfolioProjects.findIndex(
        (item) => item.slug === project.slug
    );
    const projectNumber = String(projectIndex + 1).padStart(2, "0");
    const projectTotal = String(portfolioProjects.length).padStart(2, "0");

    const nextProject = getNextPortfolioProject(project.slug);
    const nextIndex = portfolioProjects.findIndex(
        (item) => item.slug === nextProject.slug
    );
    const nextNumber = String(nextIndex + 1).padStart(2, "0");

    const relatedServiceSlugs = new Set(
        project.filters.flatMap(
            (filter) => projectFilterServiceMap[filter] ?? []
        )
    );
    const relatedServices = serviceDetailsData.filter((service) =>
        relatedServiceSlugs.has(service.slug)
    );

    const projectPath = `/portfolio/${project.slug}`;
    const structuredData = [
        webPageSchema({
            type: "ItemPage",
            name: `${project.title} — ${project.category}`,
            description: project.summary,
            path: projectPath,
            image: project.cover.src,
        }),
        creativeWorkSchema(project),
        breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Portfolio", path: "/portfolio" },
            { name: project.title, path: projectPath },
        ]),
    ];

    return (
        <main>
            <JsonLd data={structuredData} />
            <article>
                <ProjectDetailHero
                    project={project}
                    projectNumber={projectNumber}
                    projectTotal={projectTotal}
                />
                <ProjectCoverSection project={project} />
                <ProjectStorySection
                    project={project}
                    relatedServices={relatedServices}
                />
                <ProjectGallerySection project={project} />
                <ProjectNextSection
                    nextProject={nextProject}
                    nextNumber={nextNumber}
                    total={projectTotal}
                />
            </article>
        </main>
    );
};

export default ProjectPage;
