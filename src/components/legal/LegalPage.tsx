import Link from "next/link";

import { siteConfig } from "@/config/site";
import type { LegalDocument } from "@/data/legal-data";

type LegalPageProps = {
    document: LegalDocument;
    related: LegalDocument[];
};

const LegalPage = ({ document, related }: LegalPageProps) => {
    const { title, intro, updated, sections } = document;
    const phoneHref = siteConfig.telephone.replace(/[^\d+]/g, "");

    return (
        <>
            <section className="legal-hero pt-180 pb-60">
                <div className="container">
                    <div className="row">
                        <div className="col-xxl-9 col-xl-10">
                            <div className="tp-breadcrumb-border pb-30">
                                <span className="tp-breadcrumb-subtitle fw-600 text-uppercase mb-10 tp_fade_anim">
                                    Legal
                                </span>
                                <h1 className="tp-breadcrumb-title tp-ff-sequel-bold-head mb-20 tp_fade_anim">
                                    {title}
                                </h1>
                                <span className="legal-updated">
                                    Last updated {updated}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="legal-body pb-140">
                <div className="container">
                    <div className="row">
                        <div className="col-xxl-8 offset-xxl-2 col-xl-10">
                            <p className="legal-intro">{intro}</p>

                            <div className="legal-sections">
                                {sections.map((section) => (
                                    <section
                                        key={section.title}
                                        className="legal-section"
                                    >
                                        <h2 className="legal-section-title tp-ff-sequel-roman">
                                            {section.title}
                                        </h2>
                                        {section.paragraphs?.map(
                                            (paragraph) => (
                                                <p key={paragraph}>
                                                    {paragraph}
                                                </p>
                                            ),
                                        )}
                                        {section.bullets?.length ? (
                                            <ul>
                                                {section.bullets.map(
                                                    (bullet) => (
                                                        <li key={bullet}>
                                                            {bullet}
                                                        </li>
                                                    ),
                                                )}
                                            </ul>
                                        ) : null}
                                    </section>
                                ))}
                            </div>

                            <div className="legal-contact">
                                <h2 className="tp-ff-sequel-roman">
                                    Questions about this page?
                                </h2>
                                <p>
                                    Email us at{" "}
                                    <a href={`mailto:${siteConfig.email}`}>
                                        {siteConfig.email}
                                    </a>
                                    {siteConfig.telephone ? (
                                        <>
                                            {" "}
                                            or call{" "}
                                            <a href={`tel:${phoneHref}`}>
                                                {siteConfig.telephone}
                                            </a>
                                        </>
                                    ) : null}
                                    .
                                </p>
                                <p>
                                    {siteConfig.name} · {siteConfig.location}
                                </p>
                            </div>

                            <nav
                                className="legal-related"
                                aria-label="Other legal pages"
                            >
                                {related.map((item) => (
                                    <Link
                                        key={item.path}
                                        href={item.path}
                                        className="legal-related-link"
                                    >
                                        {item.title}
                                    </Link>
                                ))}
                            </nav>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default LegalPage;
