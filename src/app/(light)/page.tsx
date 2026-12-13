import CreativeAgencyPortfolio from "@/components/portfolio/CreativeAgencyPortfolio";
import CreativeAgencyService from "@/components/service/CreativeAgencyService";
import CreativeAgencyAbout from "@/components/about/CreativeAgencyAbout";
import CreativeAgencyHero from "@/components/hero/CreativeAgencyHero";
import JsonLd from "@/components/seo/JsonLd";
import { getServiceList } from "@/lib/content";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { itemListSchema, webPageSchema } from "@/lib/schema";

export const metadata = pageMetadata({
    title: siteConfig.title,
    description: siteConfig.description,
    path: "/",
    keywords: [...siteConfig.keywords],
    absoluteTitle: true,
});

const page = async () => {
    const services = await getServiceList();
    const structuredData = [
        webPageSchema({
            name: "Astrovia Agency — Creative Studio",
            description: siteConfig.description,
            path: "/",
            image: siteConfig.ogImage,
        }),
        itemListSchema(
            "Astrovia Agency services",
            "/",
            services.map((service) => ({
                name: service.title,
                path: `/services/${service.slug}`,
                description: service.description,
                type: "Service",
                image: service.image ?? undefined,
            }))
        ),
    ];

    return (
        <main>
            <JsonLd data={structuredData} />
            <CreativeAgencyHero />
            <CreativeAgencyAbout />
            <CreativeAgencyService services={services} />
            <CreativeAgencyPortfolio />
        </main>
    );
};

export default page;
