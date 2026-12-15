import FaqBreadcrumb from "@/components/breadcrumb/FaqBreadcrumb";
import FaqArea from "@/components/faq/FaqArea";
import JsonLd from "@/components/seo/JsonLd";
import PageAnimations from "@/components/shared/animation/PageAnimations";
import { faqItems } from "@/data/faq-data";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

export const metadata = pageMetadata({
    title: "Frequently Asked Questions",
    description:
        "Answers to common questions about Astrovia Agency's services, process, timelines, pricing, video, AI work, and project support.",
    path: "/faq",
    keywords: [
        "Astrovia Agency FAQ",
        "creative agency questions",
        "branding project process",
        "agency pricing",
        "AI project timeline",
    ],
});

const structuredData = [
    faqSchema(faqItems, {
        path: "/faq",
        name: "Astrovia Agency frequently asked questions",
    }),
    breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "FAQ", path: "/faq" },
    ]),
];

const page = () => {
    return (
        <main>
            <JsonLd data={structuredData} />
            <FaqBreadcrumb />
            <FaqArea />
            <PageAnimations />
        </main>
    );
};

export default page;
