import portfolioProjects from "./portfolio-projects";
import servicesData from "./service-data";

// Only show services that are actually used by a project in the portfolio
export const portfolioFilters = [
    { key: "all", label: "All" },
    ...servicesData
        .filter((service) =>
            portfolioProjects.some((project) =>
                project.filters.includes(service.slug)
            )
        )
        .map((service) => ({ key: service.slug, label: service.title })),
];
