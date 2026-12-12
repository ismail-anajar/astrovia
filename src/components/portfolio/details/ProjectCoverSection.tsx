import type { PortfolioProject } from "@/types/portfolio-project-dt";
import Image from "next/image";

interface ProjectCoverSectionProps {
    project: PortfolioProject;
}

const ProjectCoverSection = ({ project }: ProjectCoverSectionProps) => {
    const meta = [
        { label: "Client", value: project.client },
        { label: "Year", value: project.year },
        { label: "Location", value: project.location },
        { label: "Scope", value: project.category },
    ];

    return (
        <section className="astro-project-cover">
            <div className="container">
                <figure className="astro-project-cover-figure tp_fade_anim">
                    <div className="astro-project-cover-media scale-up-img">
                        <Image
                            className="scale-up"
                            src={project.cover.src}
                            alt={project.cover.alt}
                            width={project.cover.width}
                            height={project.cover.height}
                            sizes="(max-width: 767px) 100vw, (max-width: 1399px) 90vw, 1320px"
                            quality={90}
                            priority
                        />
                    </div>

                    <figcaption className="astro-project-cover-caption">
                        <span>Cover — {project.client}</span>
                        <span>
                            {project.category} / {project.year}
                        </span>
                    </figcaption>
                </figure>

                <dl className="astro-project-meta">
                    {meta.map((item, index) => (
                        <div
                            key={item.label}
                            className="astro-project-meta-item tp_fade_anim"
                            data-delay={`${0.1 + index * 0.08}`}
                        >
                            <dt>{item.label}</dt>
                            <dd>{item.value}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
};

export default ProjectCoverSection;
