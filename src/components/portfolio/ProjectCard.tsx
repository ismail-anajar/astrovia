import type { PublicPortfolioProject } from "@/types/content";
import Image from "@/components/shared/AppImage";
import Link from "next/link";

interface ProjectCardProps {
    project: PublicPortfolioProject;
    index: number;
}

const ProjectCard = ({ project, index }: ProjectCardProps) => {
    return (
        <article className="tp-portfolio-item astro-work-card mb-70">
            <Link
                className="astro-work-card-link"
                href={`/portfolio/${project.slug}`}
                aria-label={`View the ${project.title} project`}
            >
                <div className="tp-portfolio-thumb astro-work-card-media">
                    <Image
                        className="astro-work-card-image"
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 45vw"
                    />
                    <span className="astro-work-card-index">
                        {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="astro-work-card-open">
                        View project <span aria-hidden="true">↗</span>
                    </span>
                </div>

                <div className="tp-portfolio-content d-flex flex-wrap gap-2 justify-content-between align-items-center">
                    <h2 className="tp-portfolio-title tp-title-anim fix mb-20">
                        <span className="tp-title-text">{project.title}</span>
                    </h2>
                    <span className="tp-portfolio-subtitle tp-ff-sequel-roman mb-20">
                        {project.category ?? ""}
                        {project.year ? (
                            <span className="astro-work-card-year">
                                {" "}
                                / {project.year}
                            </span>
                        ) : null}
                    </span>
                </div>
            </Link>
        </article>
    );
};

export default ProjectCard;
