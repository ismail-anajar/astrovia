import { siteConfig } from "@/config/site";
import servicesData from "@/data/service-data";
import type { PortfolioProject } from "@/types/portfolio-project-dt";
import type { ServiceDetail } from "@/types/service-detail-dt";
import type { TeamMember } from "@/types/team-dt";

import { absoluteUrl } from "@/lib/seo";

export type SchemaNode = Record<string, unknown>;

export const organizationId = `${siteConfig.url}/#organization`;
export const websiteId = `${siteConfig.url}/#website`;

const serviceCatalog = {
    "@type": "OfferCatalog",
    name: "Creative and digital services",
    itemListElement: servicesData.map((service, index) => ({
        "@type": "Offer",
        position: index + 1,
        itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.description,
            url: absoluteUrl(`/services/${service.slug}`),
        },
    })),
};

export function organizationSchema(): SchemaNode {
    return {
        "@type": ["Organization", "ProfessionalService"],
        "@id": organizationId,
        name: siteConfig.name,
        legalName: siteConfig.legalName,
        alternateName: [siteConfig.shortName, "Astrovia Studio"],
        url: siteConfig.url,
        logo: {
            "@type": "ImageObject",
            url: absoluteUrl("/assets/img/logo/astrovia-logo.png"),
            width: 1632,
            height: 481,
        },
        image: absoluteUrl(siteConfig.ogImage),
        description: siteConfig.description,
        slogan: siteConfig.tagline,
        email: siteConfig.email,
        ...(siteConfig.telephone ? { telephone: siteConfig.telephone } : {}),
        ...(siteConfig.address
            ? {
                  address: {
                      "@type": "PostalAddress",
                      ...siteConfig.address,
                  },
              }
            : {}),
        areaServed: [...siteConfig.areaServed],
        knowsAbout: [...siteConfig.knowsAbout],
        knowsLanguage: ["en"],
        hasOfferCatalog: serviceCatalog,
        contactPoint: [
            {
                "@type": "ContactPoint",
                contactType: "sales",
                email: siteConfig.email,
                availableLanguage: ["English"],
                url: absoluteUrl("/contact"),
            },
        ],
        ...(siteConfig.social.length > 0 ? { sameAs: [...siteConfig.social] } : {}),
    };
}

export function websiteSchema(): SchemaNode {
    return {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteConfig.url,
        name: siteConfig.name,
        alternateName: siteConfig.shortName,
        description: siteConfig.description,
        inLanguage: siteConfig.language,
        publisher: { "@id": organizationId },
        copyrightYear: new Date().getFullYear(),
        copyrightHolder: { "@id": organizationId },
    };
}

type WebPageOptions = {
    type?:
        | "WebPage"
        | "AboutPage"
        | "CollectionPage"
        | "ContactPage"
        | "ProfilePage"
        | "ItemPage"
        | "FAQPage";
    name: string;
    description: string;
    path: string;
    image?: string;
};

export function webPageSchema({
    type = "WebPage",
    name,
    description,
    path,
    image,
}: WebPageOptions): SchemaNode {
    const url = absoluteUrl(path);

    return {
        "@type": type,
        "@id": `${url}#webpage`,
        url,
        name,
        description,
        isPartOf: { "@id": websiteId },
        about: { "@id": organizationId },
        inLanguage: siteConfig.language,
        ...(image
            ? {
                  primaryImageOfPage: {
                      "@type": "ImageObject",
                      url: absoluteUrl(image),
                  },
              }
            : {}),
    };
}

type BreadcrumbItem = {
    name: string;
    path: string;
};

export function breadcrumbSchema(items: BreadcrumbItem[]): SchemaNode {
    const lastItem = items[items.length - 1];
    const pageUrl = absoluteUrl(lastItem?.path ?? "/");

    return {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            item:
                item.path === "/"
                    ? siteConfig.url
                    : absoluteUrl(item.path),
        })),
    };
}

type ItemListEntry = {
    name: string;
    path: string;
    description?: string;
    type?: string;
    image?: string;
};

export function itemListSchema(
    name: string,
    path: string,
    items: ItemListEntry[]
): SchemaNode {
    const pageUrl = absoluteUrl(path);

    return {
        "@type": "ItemList",
        "@id": `${pageUrl}#itemlist`,
        name,
        numberOfItems: items.length,
        itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
                "@type": item.type ?? "Thing",
                name: item.name,
                url: absoluteUrl(item.path),
                ...(item.description
                    ? { description: item.description }
                    : {}),
                ...(item.image ? { image: absoluteUrl(item.image) } : {}),
            },
        })),
    };
}

export function serviceSchema(service: ServiceDetail): SchemaNode {
    const url = absoluteUrl(`/services/${service.slug}`);

    return {
        "@type": "Service",
        "@id": `${url}#service`,
        name: service.name,
        serviceType: service.name,
        description: service.metaDescription,
        url,
        image: absoluteUrl(service.hero.image.src),
        provider: { "@id": organizationId },
        areaServed: [...siteConfig.areaServed],
        mainEntityOfPage: { "@id": `${url}#webpage` },
        keywords: service.keywords.join(", "),
        hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `${service.name} capabilities`,
            itemListElement: service.offerings.items.map(
                (offering, index) => ({
                    "@type": "Offer",
                    position: index + 1,
                    itemOffered: {
                        "@type": "Service",
                        name: offering.title,
                        description: offering.description,
                    },
                })
            ),
        },
    };
}

type FaqEntry = {
    question?: string;
    answer?: string;
    title?: string;
    content?: string;
};

export function faqSchema(
    items: FaqEntry[],
    { path, name }: { path: string; name: string }
): SchemaNode {
    const url = absoluteUrl(path);
    const questions = items
        .map((item) => {
            const question = item.question ?? item.title;
            const answer = item.answer ?? item.content;

            if (!question || !answer) return null;

            return {
                "@type": "Question",
                name: question,
                acceptedAnswer: {
                    "@type": "Answer",
                    text: answer,
                },
            };
        })
        .filter((item): item is NonNullable<typeof item> => item !== null);

    return {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        url,
        name,
        description: `${name} — answers to common questions about working with ${siteConfig.name}.`,
        isPartOf: { "@id": websiteId },
        about: { "@id": organizationId },
        inLanguage: siteConfig.language,
        mainEntity: questions,
    };
}

export function creativeWorkSchema(project: PortfolioProject): SchemaNode {
    const url = absoluteUrl(`/portfolio/${project.slug}`);

    return {
        "@type": "CreativeWork",
        "@id": `${url}#creativework`,
        name: project.title,
        headline: `${project.title} — ${project.category}`,
        description: project.summary,
        abstract: project.description.join(" "),
        url,
        image: [project.cover.src, ...project.gallery.slice(0, 4).map((image) => image.src)].map(
            (image) => absoluteUrl(image)
        ),
        creator: { "@id": organizationId },
        copyrightHolder: { "@id": organizationId },
        copyrightYear: Number(project.year),
        genre: project.category,
        keywords: project.services.join(", "),
        about: {
            "@type": "Organization",
            name: project.client,
        },
        locationCreated: {
            "@type": "Place",
            name: project.location,
        },
        inLanguage: siteConfig.language,
        mainEntityOfPage: { "@id": `${url}#webpage` },
        isPartOf: { "@id": websiteId },
    };
}

export function personSchema(member: TeamMember): SchemaNode {
    const url = absoluteUrl(`/team-details/${member.slug}`);

    return {
        "@type": "Person",
        "@id": `${url}#person`,
        name: member.name,
        jobTitle: member.role,
        description: member.description,
        url,
        image: absoluteUrl(member.image),
        email: member.email,
        telephone: member.phone,
        worksFor: { "@id": organizationId },
        knowsAbout: member.skills.map((skill) => skill.title),
        mainEntityOfPage: { "@id": `${url}#webpage` },
    };
}
