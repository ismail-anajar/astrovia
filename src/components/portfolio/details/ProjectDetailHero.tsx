import Image from "@/components/shared/AppImage";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { PortfolioProject } from "@/types/portfolio-project-dt";

interface ProjectDetailHeroProps {
    project: PortfolioProject;
}

const ProjectDetailHero = ({ project }: ProjectDetailHeroProps) => {
    return (
        <section
            className="astro-case-hero"
            style={{ "--case-accent": project.accent } as CSSProperties}
        >
            <Image
                src={project.cover.src}
                alt={project.cover.alt}
                fill
                sizes="100vw"
                quality={90}
                priority
                className="astro-case-hero-image"
            />

            <div className="astro-case-container astro-case-hero-inner">
                <div
                    className="astro-case-hero-top tp_fade_anim"
                    data-on-scroll="0"
                >
                    <Link className="astro-case-hero-back" href="/portfolio">
                        <span aria-hidden="true">←</span> Go Back
                    </Link>
                </div>

                <div className="astro-case-hero-bottom">
                    <h1
                        className="astro-case-hero-title tp_fade_anim"
                        data-delay=".2"
                        data-on-scroll="0"
                    >
                        {project.title}
                    </h1>
                </div>
            </div>
        </section>
    );
};

export default ProjectDetailHero;
