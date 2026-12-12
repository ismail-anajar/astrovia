import ServiceOfferingsSection from "@/components/service/details/ServiceOfferingsSection";
import ServiceMessageBanner from "@/components/service/details/ServiceMessageBanner";
import ServiceProcessSection from "@/components/service/details/ServiceProcessSection";
import ServiceDetailHero from "@/components/service/details/ServiceDetailHero";
import ServiceFinalCta from "@/components/service/details/ServiceFinalCta";
import ServiceFaqSection from "@/components/service/details/ServiceFaqSection";
import { getServiceDetail, serviceDetailsData } from "@/data/service-details-data";
import PageBanner from "@/components/banner/PageBanner";
import JsonLd from "@/components/seo/JsonLd";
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

export const dynamicParams = false;

export function generateStaticParams() {
    return serviceDetailsData.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
    params,
}: ServiceDetailPageProps): Promise<Metadata> {
    const { slug } = await params;
    const service = getServiceDetail(slug);

    if (!service) {
        return pageMetadata({
            title: "Service Not Found",
            description: "The requested service page could not be found.",
            path: `/services/${slug}`,
            noIndex: true,
        });
    }

    return pageMetadata({
        title: service.metaTitle,
        description: service.metaDescription,
        path: `/services/${service.slug}`,
        keywords: service.keywords,
        image: `/assets/img/og/services/${service.slug}.jpg`,
        imageAlt: service.hero.image.alt,
        imageWidth: 1200,
        imageHeight: 630,
    });
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
    const { slug } = await params;
    const service = getServiceDetail(slug);

    if (!service) {
        notFound();
    }

    const serviceNavigation = serviceDetailsData.map(({ slug: serviceSlug, name }) => ({
        slug: serviceSlug,
        name,
    }));

    const servicePath = `/services/${service.slug}`;
    const serviceTotal = String(serviceDetailsData.length).padStart(2, "0");
    const structuredData = [
        webPageSchema({
            type: "ItemPage",
            name: `${service.name} Services`,
            description: service.metaDescription,
            path: servicePath,
            image: service.hero.image.src,
        }),
        serviceSchema(service),
        faqSchema(service.faq.items, {
            path: servicePath,
            name: `${service.name} frequently asked questions`,
        }),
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
            <PageBanner src={service.banner.src} alt={service.banner.alt} />
            <ServiceProcessSection process={service.process} />
            <ServiceOfferingsSection offerings={service.offerings} />
            <ServiceFaqSection slug={service.slug} faq={service.faq} />
            <ServiceMessageBanner
                serviceName={service.name}
                serviceIndex={service.index}
                message={service.message}
            />
            <ServiceFinalCta
                cta={service.cta}
                currentSlug={service.slug}
                services={serviceNavigation}
            />
        </main>
    );
}
