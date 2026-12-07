import ProjectCard from "@/components/portfolio/ProjectCard";
import portfolioProjects from "@/data/portfolio-projects";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Selected Work - Astrovia Agency",
    description:
        "Explore selected brand identities, campaigns, and digital experiences created by Astrovia Agency.",
};

const projectCount = String(portfolioProjects.length).padStart(2, "0");

const PortfolioPage = () => {
    return (
        <main>
            <section className="astro-work-hero">
                <div className="container">
                    <div
                        className="astro-work-hero-topline tp_fade_anim"
                        data-delay=".2"
                    >
                        <span className="astro-work-eyebrow">
                            Astrovia Agency — Selected work
                        </span>
                        <span className="astro-work-eyebrow">
                            ({projectCount}) Projects
                        </span>
                    </div>

                    <h1
                        className="astro-work-title tp_fade_anim"
                        data-delay=".3"
                    >
                        Work that
                        <br />
                        moves.
                    </h1>

                    <div className="astro-work-hero-bottom">
                        <p
                            className="astro-work-lede tp_fade_anim"
                            data-delay=".4"
                        >
                            A selection of identities, campaigns, and digital
                            experiences built for ambitious brands. Every project
                            is a collaboration — strategy, design, and craft in
                            one system.
                        </p>

                        <Link
                            className="astro-work-scroll tp_fade_anim"
                            data-delay=".5"
                            href="#all-work"
                        >
                            Scroll to explore <span aria-hidden="true">↓</span>
                        </Link>
                    </div>
                </div>
            </section>

            <section id="all-work" className="astro-work-section">
                <div className="container">
                    <div className="astro-work-section-head">
                        <h2 className="astro-work-section-title">All projects</h2>
                        <span className="astro-work-section-meta">
                            Branding · Digital · Campaigns
                        </span>
                    </div>

                    <div className="row gx-50">
                        {portfolioProjects.map((project, index) => (
                            <div className="col-lg-6" key={project.slug}>
                                <ProjectCard project={project} index={index} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
};

export default PortfolioPage;
