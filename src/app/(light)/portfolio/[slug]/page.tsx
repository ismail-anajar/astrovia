import ProjectDetailHero from "@/components/portfolio/details/ProjectDetailHero";
import ProjectGallerySection from "@/components/portfolio/details/ProjectGallerySection";
import ProjectIntroSection from "@/components/portfolio/details/ProjectIntroSection";
import ProjectRelatedSection from "@/components/portfolio/details/ProjectRelatedSection";
import { getPortfolioDetailBySlug, getPortfolioDetails } from "@/lib/content";
import JsonLd from "@/components/seo/JsonLd";
import PageAnimations from "@/components/shared/animation/PageAnimations";
import { richTextToPlainText } from "@/lib/rich-text";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, creativeWorkSchema, webPageSchema } from "@/lib/schema";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type ProjectPageProps = {
    params: Promise<{ slug: string }>;
};

export const generateStaticParams = async () => {
    const projects = await getPortfolioDetails();
    return projects.map((project) => ({ slug: project.slug }));
};

export async function generateMetadata({
    params,
}: ProjectPageProps): Promise<Metadata> {
    const { slug } = await params;
    const project = await getPortfolioDetailBySlug(slug);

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
        description: richTextToPlainText(project.summary),
        path: `/portfolio/${project.slug}`,
        keywords: [
            project.client,
            project.category,
            ...project.services,
        ],
        image: project.cover.src,
        imageAlt: project.cover.alt,
        imageWidth: 1200,
        imageHeight: 630,
        type: "article",
    });
}

const ProjectPage = async ({ params }: ProjectPageProps) => {
    const { slug } = await params;
    const project = await getPortfolioDetailBySlug(slug);

    if (!project) {
        notFound();
    }

    const portfolioProjects = await getPortfolioDetails();
    const projectIndex = portfolioProjects.findIndex(
        (item) => item.slug === project.slug
    );

    const orderedProjects = [
        ...portfolioProjects.slice(projectIndex + 1),
        ...portfolioProjects.slice(0, projectIndex),
    ];
    const relatedProjects = orderedProjects
        .filter((item) => item.slug !== project.slug)
        .slice(0, 6);

    const projectPath = `/portfolio/${project.slug}`;
    const structuredData = [
        webPageSchema({
            type: "ItemPage",
            name: `${project.title} — ${project.category}`,
            description: richTextToPlainText(project.summary),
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
                <ProjectDetailHero project={project} />
                <ProjectIntroSection project={project} />
                <ProjectGallerySection project={project} />
                <ProjectRelatedSection projects={relatedProjects} />
            </article>
            <PageAnimations />
        </main>
    );
};

export default ProjectPage;
