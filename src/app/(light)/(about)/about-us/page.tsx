import BrandingStudioBrand from "@/components/brand/BrandingStudioBrand";
import AboutUsTeam from "@/components/team/AboutUsTeam";
import AboutUsSlider from "@/components/about/AboutUsSlider";
import AboutUsIntro from "@/components/about/AboutUsIntro";
import AboutUsArea from "@/components/about/AboutUsArea";
import JsonLd from "@/components/seo/JsonLd";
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

const page = () => {
    return (
        <main>
            <JsonLd data={structuredData} />
            <AboutUsArea />
            <AboutUsSlider />
            <AboutUsIntro />
            <BrandingStudioBrand spacingClass="pb-160" />
            <AboutUsTeam />
        </main>
    );
};

export default page;
