import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { getPortfolioDetails, getServiceDetails } from "@/lib/content";
import { teamData } from "@/data/team-data";

const lastModified = new Date();

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const staticRoutes: MetadataRoute.Sitemap = [
        {
            url: siteConfig.url,
            lastModified,
            changeFrequency: "weekly",
            priority: 1,
        },
        {
            url: absoluteUrl("/services"),
            lastModified,
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: absoluteUrl("/portfolio"),
            lastModified,
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: absoluteUrl("/about-us"),
            lastModified,
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: absoluteUrl("/contact"),
            lastModified,
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: absoluteUrl("/faq"),
            lastModified,
            changeFrequency: "monthly",
            priority: 0.7,
        },
        {
            url: absoluteUrl("/team"),
            lastModified,
            changeFrequency: "monthly",
            priority: 0.6,
        },
        {
            url: absoluteUrl("/privacy-policy"),
            lastModified,
            changeFrequency: "yearly",
            priority: 0.3,
        },
        {
            url: absoluteUrl("/terms-of-service"),
            lastModified,
            changeFrequency: "yearly",
            priority: 0.3,
        },
        {
            url: absoluteUrl("/cookie-policy"),
            lastModified,
            changeFrequency: "yearly",
            priority: 0.3,
        },
    ];

    const [services, portfolioProjects] = await Promise.all([
        getServiceDetails(),
        getPortfolioDetails(),
    ]);

    const serviceRoutes: MetadataRoute.Sitemap = services.map(
        (service) => ({
            url: absoluteUrl(`/services/${service.slug}`),
            lastModified,
            changeFrequency: "monthly",
            priority: 0.8,
            images: [
                service.hero.image.src,
                service.banner.src,
            ].filter((src): src is string => Boolean(src)).map(absoluteUrl),
        })
    );

    const projectRoutes: MetadataRoute.Sitemap = portfolioProjects.map(
        (project) => ({
            url: absoluteUrl(`/portfolio/${project.slug}`),
            lastModified,
            changeFrequency: "monthly",
            priority: 0.8,
            images: [
                absoluteUrl(project.cover.src),
                ...project.gallery.slice(0, 4).map((image) =>
                    absoluteUrl(image.src)
                ),
            ],
        })
    );

    const teamRoutes: MetadataRoute.Sitemap = teamData.map((member) => ({
        url: absoluteUrl(`/team-details/${member.slug}`),
        lastModified,
        changeFrequency: "yearly",
        priority: 0.5,
        images: [absoluteUrl(member.image)],
    }));

    return [...staticRoutes, ...serviceRoutes, ...projectRoutes, ...teamRoutes];
}
