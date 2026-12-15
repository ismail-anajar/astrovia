import Image from "@/components/shared/AppImage";

type AboutFeature = {
    id: number;
    title: string;
    description: string;
    image: string;
};

const aboutFeatures: AboutFeature[] = [
    {
        id: 1,
        title: "Bold ideas",
        description:
            "We find the sharpest idea at the heart of your business and turn it into a distinctive brand.",
        image: "/assets/img/about/creative-First-approach.jpg",
    },
    {
        id: 2,
        title: "Digital that works",
        description:
            "From websites to campaigns, we build useful digital experiences made to move people to act.",
        image: "/assets/img/about/digital-solutions.jpg",
    },
];

const AboutUsIntro = () => {
    return (
        <section className="about-page-approach" id="about-approach">
            <div className="container">
                <div className="about-page-section-heading">
                    <div>
                        <span className="about-page-eyebrow">Our approach</span>
                        <h2>Thoughtful by design.</h2>
                    </div>
                    <p>Strategy, creativity, and technology work best together. We bring them into one clear process, shaped around your goals.</p>
                </div>
                <div className="about-page-features">
                    {aboutFeatures.map((item) => (
                        <article key={item.id} className="about-page-feature">
                            <div className="about-page-feature-image">
                                <Image src={item.image} width={720} height={520} alt={item.title} />
                            </div>
                            <div className="about-page-feature-copy">
                                <span>0{item.id}</span>
                                <div>
                                    <h3>{item.title}</h3>
                                    <p>{item.description}</p>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
                <div className="about-page-capabilities" aria-label="Our capabilities">
                    <span>Brand strategy</span><span>Identity</span><span>Web &amp; digital</span><span>Content &amp; campaigns</span>
                </div>
            </div>
        </section>
    );
};

export default AboutUsIntro;
