import ServiceIntroBanner from "@/components/banner/ServiceIntroBanner";
import ServiceGallery from "@/components/gallery/ServiceGallery";
import PageBanner from "@/components/banner/PageBanner";
import ServiceArea from "@/components/service/ServiceArea";
import JsonLd from "@/components/seo/JsonLd";
import servicesData from "@/data/service-data";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, itemListSchema, webPageSchema } from "@/lib/schema";

export const metadata = pageMetadata({
    title: "Branding, Web Design & AI Services",
    description:
        "Explore Astrovia Agency's branding, UI/UX design, web development, social media, and AI solutions for ambitious brands.",
    path: "/services",
    keywords: [
        "branding services",
        "UI UX design services",
        "web development services",
        "social media services",
        "AI solutions",
        "creative agency services",
    ],
});

const structuredData = [
    webPageSchema({
        type: "CollectionPage",
        name: "Astrovia Agency services",
        description:
            "Branding, UI/UX design, development, social media, and AI solutions from Astrovia Agency.",
        path: "/services",
    }),
    itemListSchema(
        "Creative and digital services",
        "/services",
        servicesData.map((service) => ({
            name: service.title,
            path: `/services/${service.slug}`,
            description: service.description,
            type: "Service",
            image: service.image,
        }))
    ),
    breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
    ]),
];

const page = () => {
    return (
        <main>
            <JsonLd data={structuredData} />
            <ServiceIntroBanner />
            <PageBanner
                src="/assets/img/banner/BMD-Cover-01.jpg.jpeg"
                alt="BMD branded delivery van wrapped in the new identity"
            />
            <ServiceArea />
            <ServiceGallery />
        </main>
    );
};

export default page;
