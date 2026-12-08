import ProjectCard from "@/components/portfolio/ProjectCard";
import JsonLd from "@/components/seo/JsonLd";
import portfolioProjects, { getPortfolioProject } from "@/data/portfolio-projects";
import type { PortfolioProjectImage } from "@/types/portfolio-project-dt";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, creativeWorkSchema, webPageSchema } from "@/lib/schema";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

type ProjectPageProps = {
    params: Promise<{ slug: string }>;
};

type GalleryFigureProps = {
    image: PortfolioProjectImage;
    index: number;
};

const GalleryFigure = ({ image, index }: GalleryFigureProps) => (
    <figure className="astro-project-figure">
        <div className="astro-project-figure-media">
            <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(max-width: 767px) 100vw, 1320px"
                quality={90}
            />
        </div>
        <figcaption>
            <span className="astro-project-figure-index">
                {String(index + 1).padStart(2, "0")}
            </span>
            {image.caption ?? image.alt}
        </figcaption>
    </figure>
);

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
        image: project.cover.src,
        imageAlt: project.cover.alt,
        imageWidth: project.cover.width,
        imageHeight: project.cover.height,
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
    const moreProjects = portfolioProjects
        .filter((item) => item.slug !== project.slug)
        .slice(0, 3);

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
                <section className="astro-project-hero tp-hero-bg">
                    <div className="container">
                        <div className="astro-project-hero-topline tp_fade_anim">
                            <Link
                                className="astro-project-back"
                                href="/portfolio"
                            >
                                <span aria-hidden="true">←</span> All projects
                            </Link>
                            <span className="astro-project-count">
                                {projectNumber} / {projectTotal}
                            </span>
                        </div>

                        <div className="astro-project-hero-heading">
                            <span
                                className="astro-project-eyebrow tp_fade_anim"
                                data-delay=".2"
                            >
                                <span
                                    className="astro-project-accent"
                                    style={{
                                        backgroundColor: project.accent,
                                    }}
                                    aria-hidden="true"
                                />
                                {project.category} · {project.year}
                            </span>
                            <h1
                                className="astro-project-title tp_fade_anim"
                                data-delay=".3"
                            >
                                {project.title}
                            </h1>
                            <p
                                className="astro-project-summary tp_fade_anim"
                                data-delay=".4"
                            >
                                {project.summary}
                            </p>
                        </div>

                        <div className="astro-project-meta">
                            <div className="astro-project-meta-item">
                                <span>Client</span>
                                <p>{project.client}</p>
                            </div>
                            <div className="astro-project-meta-item">
                                <span>Year</span>
                                <p>{project.year}</p>
                            </div>
                            <div className="astro-project-meta-item">
                                <span>Location</span>
                                <p>{project.location}</p>
                            </div>
                            <div className="astro-project-meta-item">
                                <span>Disciplines</span>
                                <p>{project.services.join(", ")}</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="astro-project-cover-section tp-hero-bg">
                    <div className="astro-project-cover-wrap">
                        <figure className="astro-project-cover">
                            <Image
                                src={project.cover.src}
                                alt={project.cover.alt}
                                width={project.cover.width}
                                height={project.cover.height}
                                sizes="(max-width: 767px) 100vw, 1600px"
                                quality={90}
                                priority
                            />
                        </figure>
                    </div>
                </section>

                <section className="astro-project-story">
                    <div className="container">
                        <div className="row gx-50">
                            <aside className="col-lg-4">
                                <div className="astro-project-story-aside">
                                    <span className="astro-project-label">
                                        The project
                                    </span>

                                    <ul className="astro-project-services">
                                        {project.services.map((service) => (
                                            <li key={service}>{service}</li>
                                        ))}
                                    </ul>

                                    <span className="astro-project-label">
                                        Deliverables
                                    </span>
                                    <ul className="astro-project-deliverables">
                                        {project.deliverables.map(
                                            (deliverable) => (
                                                <li key={deliverable}>
                                                    {deliverable}
                                                </li>
                                            )
                                        )}
                                    </ul>
                                </div>
                            </aside>

                            <div className="col-lg-8">
                                <div className="astro-project-story-body">
                                    {project.description.map((paragraph) => (
                                        <p key={paragraph}>{paragraph}</p>
                                    ))}
                                </div>

                                <div className="astro-project-facts">
                                    <div>
                                        <span>Client</span>
                                        <p>{project.client}</p>
                                    </div>
                                    <div>
                                        <span>Year</span>
                                        <p>{project.year}</p>
                                    </div>
                                    <div>
                                        <span>Location</span>
                                        <p>{project.location}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="gallery" className="astro-project-gallery">
                    <div className="container">
                        <div className="astro-project-gallery-head">
                            <h2>Selected frames</h2>
                            <span>
                                {String(project.gallery.length).padStart(2, "0")}{" "}
                                visuals
                            </span>
                        </div>

                        <div className="astro-project-gallery-list">
                            {project.gallery.map((image, index) => (
                                <GalleryFigure
                                    key={image.src}
                                    image={image}
                                    index={index}
                                />
                            ))}
                        </div>
                    </div>
                </section>

                <section id="more-projects" className="astro-project-more">
                    <div className="container">
                        <div className="astro-project-more-head">
                            <div>
                                <span className="astro-project-label">
                                    Keep exploring
                                </span>
                                <h2>More projects</h2>
                            </div>

                            <Link
                                className="astro-project-more-all"
                                href="/portfolio"
                            >
                                View all projects{" "}
                                <span aria-hidden="true">↗</span>
                            </Link>
                        </div>

                        <div className="row gx-40">
                            {moreProjects.map((item) => (
                                <div
                                    className="col-lg-4 col-md-6"
                                    key={item.slug}
                                >
                                    <ProjectCard
                                        project={item}
                                        index={portfolioProjects.findIndex(
                                            (entry) =>
                                                entry.slug === item.slug
                                        )}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </article>
        </main>
    );
};

export default ProjectPage;
