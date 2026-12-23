import AboutUsTeam from "@/components/team/AboutUsTeam";
import AboutUsSlider from "@/components/about/AboutUsSlider";
import AboutUsIntro from "@/components/about/AboutUsIntro";
import AboutUsArea from "@/components/about/AboutUsArea";
import JsonLd from "@/components/seo/JsonLd";
import PageAnimations from "@/components/shared/animation/PageAnimations";
import { getAboutPageContent } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";

export const metadata = pageMetadata({
    title: "About Us",
    description:
        "Meet Astrovia Agency, a creative studio combining strategy, design, and development to build brands and digital experiences that stand out and perform.",
    path: "/about-us",
    keywords: [
        "about Astrovia Agency",
        "creative studio",
        "brand design studio",
        "digital agency",
        "branding and web design team",
    ],
});

const structuredData = [
    webPageSchema({
        type: "AboutPage",
        name: "About Astrovia Agency",
        description:
            "The story, approach, and team behind Astrovia Agency's branding, web, and AI work.",
        path: "/about-us",
    }),
    breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "About Us", path: "/about-us" },
    ]),
];

const page = async () => {
    const content = await getAboutPageContent();

    return (
        <main className="about-page">
            <JsonLd data={structuredData} />
            <AboutUsArea title={content.heroTitle} lede={content.heroLede} />
            <AboutUsSlider images={content.workImages} />
            <AboutUsIntro
                eyebrow={content.approachEyebrow}
                title={content.approachTitle}
                description={content.approachDescription}
                features={content.approachFeatures}
                capabilities={content.approachCapabilities}
            />
            <AboutUsTeam
                teamEyebrow={content.teamEyebrow}
                teamTitle={content.teamTitle}
                teamCtaLabel={content.teamCtaLabel}
                teamCtaHref={content.teamCtaHref}
                teamImages={content.teamImages}
                historyTitle={content.historyTitle}
                historyTitleMobile={content.historyTitleMobile}
                historyCtaLabel={content.historyCtaLabel}
                historyCtaHref={content.historyCtaHref}
                historyImages={content.historyImages}
            />
            <PageAnimations />
        </main>
    );
};

export default page;
