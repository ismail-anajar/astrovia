import { ArrowIconTwelve } from "@/svg/ArrowIcons";
import type { PortfolioProject } from "@/types/portfolio-project-dt";
import Image from "next/image";
import Link from "next/link";

interface ProjectNextSectionProps {
    nextProject: PortfolioProject;
    nextNumber: string;
    total: string;
}

const ProjectNextSection = ({
    nextProject,
    nextNumber,
    total,
}: ProjectNextSectionProps) => {
    return (
        <section className="astro-project-next">
            <div className="container">
                <div className="astro-project-next-topline tp_fade_anim">
                    <span className="astro-project-next-label">
                        Next project
                    </span>
                    <Link className="astro-project-next-all" href="/portfolio">
                        All work <span aria-hidden="true">↗</span>
                    </Link>
                </div>

                <Link
                    className="astro-project-next-card tp_fade_anim"
                    href={`/portfolio/${nextProject.slug}`}
                    aria-label={`View the next project: ${nextProject.title}`}
                >
                    <div className="astro-project-next-copy">
                        <span
                            className="astro-project-next-index"
                            style={{ color: nextProject.accent }}
                        >
                            {nextNumber} — {total}
                        </span>

                        <h2 className="astro-project-next-title reveal-text">
                            {nextProject.title}
                        </h2>

                        <span className="astro-project-next-meta">
                            {nextProject.category} · {nextProject.year}
                        </span>

                        <span className="astro-project-next-cta">
                            View project
                            <span
                                className="astro-project-next-arrow"
                                aria-hidden="true"
                            >
                                <ArrowIconTwelve />
                            </span>
                        </span>
                    </div>

                    <div className="astro-project-next-media">
                        <Image
                            src={nextProject.cover.src}
                            alt={nextProject.cover.alt}
                            fill
                            sizes="(max-width: 991px) 100vw, 50vw"
                            quality={90}
                        />
                    </div>
                </Link>
            </div>
        </section>
    );
};

export default ProjectNextSection;
