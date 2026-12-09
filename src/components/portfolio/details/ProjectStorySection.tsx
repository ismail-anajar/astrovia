import { ArrowIconTwelve } from "@/svg/ArrowIcons";
import type { ServiceDetail } from "@/types/service-detail-dt";
import type { PortfolioProject } from "@/types/portfolio-project-dt";
import Link from "next/link";

interface ProjectStorySectionProps {
    project: PortfolioProject;
    relatedServices: Array<Pick<ServiceDetail, "slug" | "name">>;
}

const chapterTitles = ["The brief", "The work", "The result"];

const ProjectStorySection = ({
    project,
    relatedServices,
}: ProjectStorySectionProps) => {
    return (
        <section id="story" className="astro-project-story">
            <div className="container">
                <div className="row gx-50">
                    <div className="col-lg-4">
                        <div className="astro-project-story-rail">
                            <span className="astro-project-label tp_fade_anim">
                                The story
                            </span>
                            <h2 className="astro-project-story-title tp_fade_anim" data-delay=".1">
                                Inside {project.title}.
                            </h2>
                            <span className="astro-project-story-count tp_fade_anim" data-delay=".2">
                                01 — 03
                            </span>
                        </div>
                    </div>

                    <div className="col-lg-8">
                        <div className="astro-project-chapters">
                            {project.description.map((paragraph, index) => (
                                <article
                                    key={paragraph}
                                    className="astro-project-chapter tp_fade_anim"
                                    data-delay=".1"
                                >
                                    <span
                                        className="astro-project-chapter-index"
                                        aria-hidden="true"
                                    >
                                        {String(index + 1).padStart(2, "0")}
                                    </span>

                                    <div className="astro-project-chapter-body">
                                        <h3 className="astro-project-chapter-title">
                                            {chapterTitles[index] ?? "The work"}
                                        </h3>
                                        <p>{paragraph}</p>
                                    </div>
                                </article>
                            ))}
                        </div>

                        <div className="astro-project-story-details">
                            <div className="astro-project-story-group tp_fade_anim">
                                <h3 className="astro-project-story-subtitle">
                                    Services
                                </h3>
                                <ul className="astro-project-tags">
                                    {project.services.map((service) => (
                                        <li key={service}>{service}</li>
                                    ))}
                                </ul>
                            </div>

                            <div
                                className="astro-project-story-group tp_fade_anim"
                                data-delay=".1"
                            >
                                <h3 className="astro-project-story-subtitle">
                                    Deliverables
                                </h3>
                                <ul className="astro-project-deliverables">
                                    {project.deliverables.map((deliverable) => (
                                        <li key={deliverable}>{deliverable}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {relatedServices.length > 0 && (
                            <div className="astro-project-related tp_fade_anim">
                                <h3 className="astro-project-story-subtitle">
                                    Related expertise
                                </h3>
                                <div className="astro-project-related-links">
                                    {relatedServices.map((service) => (
                                        <Link
                                            key={service.slug}
                                            className="astro-project-related-link"
                                            href={`/services/${service.slug}`}
                                        >
                                            {service.name}
                                            <ArrowIconTwelve />
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProjectStorySection;
