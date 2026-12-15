import CreativeAgencyPortfolio from "@/components/portfolio/CreativeAgencyPortfolio";
import CreativeAgencyService from "@/components/service/CreativeAgencyService";
import CreativeAgencyAbout from "@/components/about/CreativeAgencyAbout";
import CreativeAgencyHero from "@/components/hero/CreativeAgencyHero";
import JsonLd from "@/components/seo/JsonLd";
import PageAnimations from "@/components/shared/animation/PageAnimations";
import {
  getHomePageContent,
  getServiceList,
  getSiteSettings,
} from "@/lib/content";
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
    const [services, homeContent, settings] = await Promise.all([
        getServiceList(),
        getHomePageContent(),
        getSiteSettings(),
    ]);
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
            <CreativeAgencyHero
                title={homeContent.heroTitle}
                description={homeContent.heroDescription}
                primaryCta={{
                    label: homeContent.heroPrimaryLabel,
                    href: homeContent.heroPrimaryHref,
                }}
                secondaryCta={{
                    label: homeContent.heroSecondaryLabel,
                    href: homeContent.heroSecondaryHref,
                }}
                gallery={homeContent.heroGallery}
                socialLinks={settings.socialLinks}
            />
            <CreativeAgencyAbout
                intro={homeContent.aboutIntro}
                ctaLabel={homeContent.aboutCtaLabel}
                ctaHref={homeContent.aboutCtaHref}
                features={homeContent.aboutFeatures}
            />
            <CreativeAgencyService
                services={services}
                label={homeContent.servicesLabel}
                ctaLabel={homeContent.servicesCtaLabel}
                ctaHref={homeContent.servicesCtaHref}
            />
            <CreativeAgencyPortfolio
                heading={homeContent.portfolioTitle}
                ctaLabel={homeContent.portfolioCtaLabel}
                ctaHref={homeContent.portfolioCtaHref}
            />
            <PageAnimations />
        </main>
    );
};

export default page;
