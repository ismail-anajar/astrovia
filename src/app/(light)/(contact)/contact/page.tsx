import ContactMeArea from "@/components/contact/ContactMeArea";
import JsonLd from "@/components/seo/JsonLd";
import PageAnimations from "@/components/shared/animation/PageAnimations";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";

export const metadata = pageMetadata({
    title: "Contact & Project Inquiries",
    description:
        "Contact Astrovia Agency to discuss a branding, web design, development, social media, video editing, or AI project. Tell us what you want to build.",
    path: "/contact",
    keywords: [
        "contact Astrovia Agency",
        "hire a creative agency",
        "branding project inquiry",
        "web design quote",
        "video editing quote",
        "AI project consultation",
    ],
});

const structuredData = [
    webPageSchema({
        type: "ContactPage",
        name: "Contact Astrovia Agency",
        description:
            "Start a branding, web design, development, social media, video editing, or AI project with Astrovia Agency.",
        path: "/contact",
    }),
    breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact" },
    ]),
];

const page = () => {
    return (
        <main>
            <JsonLd data={structuredData} />
            <ContactMeArea />
            <PageAnimations />
        </main>
    );
};

export default page;
