"use client";

import PhotoProviderWrapper from "@/provider/PhotoProviderWrapper";
import type { PortfolioProject } from "@/types/portfolio-project-dt";
import { PhotoView } from "react-photo-view";
import Image from "next/image";

interface ProjectGallerySectionProps {
    project: PortfolioProject;
}

const ExpandIcon = () => (
    <svg
        width="15"
        height="15"
        viewBox="0 0 15 15"
        fill="none"
        aria-hidden="true"
    >
        <path
            d="M5.5 1.5H1.5V5.5M9.5 1.5H13.5V5.5M5.5 13.5H1.5V9.5M9.5 13.5H13.5V9.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

const ProjectGallerySection = ({ project }: ProjectGallerySectionProps) => {
    const [featured, ...rest] = project.gallery;
    const total = String(project.gallery.length).padStart(2, "0");

    return (
        <section id="gallery" className="astro-project-gallery">
            <div className="astro-project-gallery-head container">
                <div>
                    <span className="astro-project-label tp_fade_anim">
                        The work
                    </span>
                    <h2 className="astro-project-gallery-title reveal-text">
                        Selected frames.
                    </h2>
                </div>
                <span className="astro-project-gallery-count">
                    {total} images
                </span>
            </div>

            {featured && (
                <div className="astro-project-poster scale-up-img">
                    <Image
                        className="astro-project-poster-image scale-up"
                        src={featured.src}
                        alt={featured.alt}
                        fill
                        sizes="100vw"
                        quality={90}
                    />
                    <div
                        className="astro-project-poster-shade"
                        aria-hidden="true"
                    />

                    <div className="astro-project-poster-content">
                        <div className="container">
                            <span className="astro-project-poster-eyebrow">
                                Featured — {featured.caption ?? featured.alt}
                            </span>

                            <div className="astro-project-poster-bottom">
                                <h3 className="astro-project-poster-title">
                                    {project.category}
                                </h3>
                                <span className="astro-project-poster-meta">
                                    {project.year} / {project.location}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div className="container">
                <PhotoProviderWrapper>
                    <div className="astro-project-masonry">
                        {rest.map((image, index) => {
                            const displayIndex = String(index + 2).padStart(2, "0");
                            const isUltraTall = image.height > image.width * 2;

                            return (
                                <figure
                                    key={image.src}
                                    className="astro-project-figure tp_fade_anim"
                                    data-delay=".1"
                                >
                                    <PhotoView src={image.src}>
                                        <button
                                            type="button"
                                            className={`astro-project-figure-media ${
                                                isUltraTall ? "is-tall" : ""
                                            }`}
                                            aria-label={`View ${
                                                image.caption ?? image.alt
                                            } full screen`}
                                        >
                                            <Image
                                                src={image.src}
                                                alt={image.alt}
                                                width={image.width}
                                                height={image.height}
                                                sizes="(max-width: 767px) 100vw, 50vw"
                                                quality={85}
                                            />

                                            <span className="astro-project-figure-index">
                                                {displayIndex}
                                            </span>

                                            <span className="astro-project-figure-zoom">
                                                <ExpandIcon />
                                            </span>

                                            {isUltraTall && (
                                                <span className="astro-project-figure-note">
                                                    Full page — tap to expand
                                                </span>
                                            )}
                                        </button>
                                    </PhotoView>

                                    <figcaption>
                                        <span>{displayIndex}</span>
                                        {image.caption ?? image.alt}
                                    </figcaption>
                                </figure>
                            );
                        })}
                    </div>
                </PhotoProviderWrapper>
            </div>
        </section>
    );
};

export default ProjectGallerySection;
