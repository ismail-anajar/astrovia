import ServiceOfferingsSection from "@/components/service/details/ServiceOfferingsSection";
import ServiceMessageBanner from "@/components/service/details/ServiceMessageBanner";
import ServiceProcessSection from "@/components/service/details/ServiceProcessSection";
import ServiceDetailHero from "@/components/service/details/ServiceDetailHero";
import ServiceFinalCta from "@/components/service/details/ServiceFinalCta";
import ServiceFaqSection from "@/components/service/details/ServiceFaqSection";
import { getServiceDetailBySlug, getServiceDetails } from "@/lib/content";
import PageBanner from "@/components/banner/PageBanner";
import JsonLd from "@/components/seo/JsonLd";
import PageAnimations from "@/components/shared/animation/PageAnimations";
import { pageMetadata } from "@/lib/seo";
import {
    breadcrumbSchema,
    faqSchema,
    serviceSchema,
    webPageSchema,
} from "@/lib/schema";
import { notFound } from "next/navigation";
import { Metadata } from "next";

interface ServiceDetailPageProps {
    params: Promise<{ slug: string }>;
}

export const dynamicParams = true;

export async function generateStaticParams() {
    const services = await getServiceDetails();
    return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
    params,
}: ServiceDetailPageProps): Promise<Metadata> {
    const { slug } = await params;
    const service = await getServiceDetailBySlug(slug);

    if (!service) {
        return pageMetadata({
            title: "Service Not Found",
            description: "The requested service page could not be found.",
            path: `/services/${slug}`,
            noIndex: true,
        });
    }

    const image = service.hero.image.src;

    return pageMetadata({
        title: service.metaTitle || `${service.name} Services`,
        description:
            service.metaDescription ||
            service.hero.intro ||
            `${service.name} services from Astrovia Agency.`,
        path: `/services/${service.slug}`,
        keywords: service.keywords,
        ...(image
            ? {
                  image,
                  imageAlt: service.hero.image.alt || service.name,
                  imageWidth: 1200,
                  imageHeight: 630,
              }
            : {}),
    });
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
    const { slug } = await params;
    const services = await getServiceDetails();
    const service = services.find((item) => item.slug === slug);

    if (!service) {
        notFound();
    }

    const serviceNavigation = services.map(({ slug: serviceSlug, name }) => ({
        slug: serviceSlug,
        name,
    }));

    const servicePath = `/services/${service.slug}`;
    const serviceTotal = String(services.length).padStart(2, "0");
    const structuredData = [
        webPageSchema({
            type: "ItemPage",
            name: `${service.name} Services`,
            description: service.metaDescription || service.hero.intro,
            path: servicePath,
            image: service.hero.image.src || undefined,
        }),
        serviceSchema(service),
        ...(service.faq.items.length > 0
            ? [
                  faqSchema(service.faq.items, {
                      path: servicePath,
                      name: `${service.name} frequently asked questions`,
                  }),
              ]
            : []),
        breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.name, path: servicePath },
        ]),
    ];

    return (
        <main>
            <JsonLd data={structuredData} />
            <ServiceDetailHero service={service} total={serviceTotal} />
            {service.banner.src ? (
                <PageBanner src={service.banner.src} alt={service.banner.alt} />
            ) : null}
            {service.process.steps.length > 0 ? (
                <ServiceProcessSection process={service.process} />
            ) : null}
            {service.offerings.items.length > 0 ? (
                <ServiceOfferingsSection offerings={service.offerings} />
            ) : null}
            {service.faq.items.length > 0 ? (
                <ServiceFaqSection slug={service.slug} faq={service.faq} />
            ) : null}
            {service.message.image.src ? (
                <ServiceMessageBanner
                    serviceName={service.name}
                    serviceIndex={service.index}
                    message={service.message}
                />
            ) : null}
            <ServiceFinalCta
                cta={service.cta}
                currentSlug={service.slug}
                services={serviceNavigation}
            />
            <PageAnimations />
        </main>
    );
}
