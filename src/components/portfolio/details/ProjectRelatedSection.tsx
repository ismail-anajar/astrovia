"use client";

import type { PortfolioProject } from "@/types/portfolio-project-dt";
import { useRef } from "react";
import Image from "@/components/shared/AppImage";
import Link from "next/link";

interface ProjectRelatedSectionProps {
    projects: PortfolioProject[];
}

const Arrow = ({ direction }: { direction: "prev" | "next" }) => (
    <svg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
        aria-hidden="true"
    >
        <path
            d={direction === "prev" ? "M11 3.5 5.5 9l5.5 5.5" : "M7 3.5 12.5 9 7 14.5"}
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

const ProjectRelatedSection = ({ projects }: ProjectRelatedSectionProps) => {
    const trackRef = useRef<HTMLDivElement>(null);

    if (projects.length === 0) {
        return null;
    }

    const scrollTrack = (direction: 1 | -1) => {
        const track = trackRef.current;

        if (!track) {
            return;
        }

        const card = track.querySelector<HTMLElement>(
            ".astro-case-related-card"
        );
        const step = card
            ? card.offsetWidth + 20
            : Math.round(track.clientWidth * 0.8);

        track.scrollBy({ left: step * direction, behavior: "smooth" });
    };

    return (
        <section className="astro-case-related">
            <div className="astro-case-container">
                <div className="astro-case-related-head">
                    <h2 className="astro-case-related-title tp_fade_anim">
                        Related Projects
                    </h2>

                    <div className="astro-case-related-nav">
                        <button
                            type="button"
                            onClick={() => scrollTrack(-1)}
                            aria-label="Scroll related projects left"
                        >
                            <Arrow direction="prev" />
                        </button>
                        <button
                            type="button"
                            onClick={() => scrollTrack(1)}
                            aria-label="Scroll related projects right"
                        >
                            <Arrow direction="next" />
                        </button>
                    </div>
                </div>

                <div
                    ref={trackRef}
                    className="astro-case-related-track"
                    role="region"
                    aria-label="Related projects"
                >
                    {projects.map((project) => (
                        <Link
                            key={project.slug}
                            href={`/portfolio/${project.slug}`}
                            className="astro-case-related-card"
                        >
                            <span className="astro-case-related-media">
                                <Image
                                    src={project.cover.src}
                                    alt={project.cover.alt}
                                    fill
                                    sizes="(max-width: 767px) 78vw, (max-width: 1199px) 42vw, 30vw"
                                    quality={85}
                                />
                            </span>

                            <span className="astro-case-related-info">
                                <span className="astro-case-related-name">
                                    {project.title}
                                </span>
                                <span className="astro-case-related-tag">
                                    {project.category}
                                </span>
                            </span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProjectRelatedSection;
