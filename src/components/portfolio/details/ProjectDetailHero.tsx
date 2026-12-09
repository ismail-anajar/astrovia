import { ButtonArrowIcon } from "@/svg/ArrowIcons";
import { ScrollLink } from "@/components/common/ScrollLink";
import type { PortfolioProject } from "@/types/portfolio-project-dt";
import SmartLink from "@/components/common/SmartLink";
import Link from "next/link";

interface ProjectDetailHeroProps {
    project: PortfolioProject;
    projectNumber: string;
    projectTotal: string;
}

const ProjectDetailHero = ({
    project,
    projectNumber,
    projectTotal,
}: ProjectDetailHeroProps) => {
    return (
        <section className="astro-project-hero">
            <div className="container">
                <div className="astro-project-hero-topline tp_fade_anim">
                    <Link className="astro-project-hero-back" href="/portfolio">
                        <span aria-hidden="true">←</span> Selected work
                    </Link>
                    <span className="astro-project-hero-count">
                        Project {projectNumber} / {projectTotal}
                    </span>
                </div>

                <div className="astro-project-hero-intro">
                    <span
                        className="astro-project-hero-kicker tp_fade_anim"
                        data-delay=".1"
                    >
                        <span
                            className="astro-project-hero-dot"
                            style={{ backgroundColor: project.accent }}
                            aria-hidden="true"
                        />
                        {project.category} · {project.year}
                    </span>

                    <div className="tp_fade_anim" data-delay=".2">
                        <h1 className="astro-project-hero-title reveal-text">
                            {project.title}
                        </h1>
                    </div>

                    <p
                        className="astro-project-hero-summary tp_fade_anim"
                        data-delay=".32"
                    >
                        {project.summary}
                    </p>

                    <div
                        className="astro-project-hero-actions tp_fade_anim"
                        data-delay=".44"
                        data-fade-from="bottom"
                        data-ease="bounce"
                    >
                        <SmartLink className="tp-btn" href="/contact">
                            <span>
                                <span className="text-1">Start a project</span>
                                <span className="text-2">Start a project</span>
                            </span>
                            <i>
                                <ButtonArrowIcon />
                                <ButtonArrowIcon />
                            </i>
                        </SmartLink>

                        <ScrollLink
                            target="#story"
                            className="astro-project-hero-link"
                        >
                            Read the story <span aria-hidden="true">↓</span>
                        </ScrollLink>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProjectDetailHero;
