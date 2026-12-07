import ServiceOfferingsSection from "@/components/service/details/ServiceOfferingsSection";
import ServiceMessageBanner from "@/components/service/details/ServiceMessageBanner";
import ServiceProcessSection from "@/components/service/details/ServiceProcessSection";
import ServiceDetailHero from "@/components/service/details/ServiceDetailHero";
import ServiceFinalCta from "@/components/service/details/ServiceFinalCta";
import ServiceFaqSection from "@/components/service/details/ServiceFaqSection";
import { getServiceDetail, serviceDetailsData } from "@/data/service-details-data";
import PageBanner from "@/components/banner/PageBanner";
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
        return {
            title: "Service Not Found - Astrovia Agency",
        };
    }

    return {
        title: service.metaTitle,
        description: service.metaDescription,
        keywords: service.keywords,
        openGraph: {
            title: service.metaTitle,
            description: service.metaDescription,
            siteName: "Astrovia Agency",
            images: [
                {
                    url: service.banner.src,
                    alt: service.banner.alt,
                },
            ],
            type: "website",
        },
        twitter: {
            card: "summary_large_image",
            title: service.metaTitle,
            description: service.metaDescription,
            images: [service.banner.src],
        },
    };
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

    const structuredData = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Service",
                name: service.name,
                serviceType: service.name,
                description: service.metaDescription,
                provider: {
                    "@type": "Organization",
                    name: "Astrovia Agency",
                },
            },
            {
                "@type": "FAQPage",
                mainEntity: service.faq.items.map((item) => ({
                    "@type": "Question",
                    name: item.question,
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: item.answer,
                    },
                })),
            },
            {
                "@type": "BreadcrumbList",
                itemListElement: [
                    {
                        "@type": "ListItem",
                        position: 1,
                        name: "Services",
                        item: "/services",
                    },
                    {
                        "@type": "ListItem",
                        position: 2,
                        name: service.name,
                        item: `/services/${service.slug}`,
                    },
                ],
            },
        ],
    };

    return (
        <main>
            <ServiceDetailHero service={service} />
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

            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
            />
        </main>
    );
}
