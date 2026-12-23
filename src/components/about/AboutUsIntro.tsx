import Image from "@/components/shared/AppImage";
import type { AboutPageFeature } from "@/types/site-content";

type AboutUsIntroProps = {
    eyebrow: string;
    title: string;
    description: string;
    features: AboutPageFeature[];
    capabilities: string[];
};

const AboutUsIntro = ({
    eyebrow,
    title,
    description,
    features,
    capabilities,
}: AboutUsIntroProps) => {
    return (
        <section className="about-page-approach" id="about-approach">
            <div className="container">
                <div className="about-page-section-heading">
                    <div>
                        <span className="about-page-eyebrow">{eyebrow}</span>
                        <h2>{title}</h2>
                    </div>
                    <p>{description}</p>
                </div>
                {features.length > 0 ? (
                    <div className="about-page-features">
                        {features.map((item, index) => (
                            <article key={`${item.title}-${index}`} className="about-page-feature">
                                <div className="about-page-feature-image">
                                    <Image
                                        src={item.image}
                                        width={720}
                                        height={520}
                                        alt={item.title}
                                    />
                                </div>
                                <div className="about-page-feature-copy">
                                    <span>{String(index + 1).padStart(2, "0")}</span>
                                    <div>
                                        <h3>{item.title}</h3>
                                        <p>{item.description}</p>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                ) : null}
                {capabilities.length > 0 ? (
                    <div className="about-page-capabilities" aria-label="Our capabilities">
                        {capabilities.map((capability, index) => (
                            <span key={`${capability}-${index}`}>{capability}</span>
                        ))}
                    </div>
                ) : null}
            </div>
        </section>
    );
};

export default AboutUsIntro;
