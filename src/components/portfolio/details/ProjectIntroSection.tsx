import type { PortfolioProject } from "@/types/portfolio-project-dt";

interface ProjectIntroSectionProps {
    project: PortfolioProject;
}

const ProjectIntroSection = ({ project }: ProjectIntroSectionProps) => {
    const meta = [
        { label: "Services", value: project.services.join(", ") },
        { label: "Client", value: project.client },
    ];

    return (
        <section className="astro-case-intro">
            <div className="astro-case-container">
                <div className="astro-case-intro-grid">
                    <div className="astro-case-intro-story">
                        <span className="astro-case-label tp_fade_anim">
                            The project summary :
                        </span>

                        <p className="astro-case-intro-lead tp_fade_anim">
                            {project.summary}
                        </p>

                        {project.description.map((paragraph, index) => (
                            <p
                                key={paragraph}
                                className="tp_fade_anim"
                                data-delay={`.${Math.min(index + 1, 4)}`}
                            >
                                {paragraph}
                            </p>
                        ))}
                    </div>

                    <dl className="astro-case-intro-meta">
                        {meta.map((item, index) => (
                            <div
                                key={item.label}
                                className="astro-case-meta-item tp_fade_anim"
                                data-delay={`.${Math.min(index + 1, 4)}`}
                            >
                                <dt>{item.label} :</dt>
                                <dd>{item.value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </section>
    );
};

export default ProjectIntroSection;
