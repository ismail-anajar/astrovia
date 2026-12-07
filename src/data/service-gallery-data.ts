import portfolioProjects from "./portfolio-projects";
import type { PortfolioProjectImage } from "@/types/portfolio-project-dt";

export type ServiceGalleryItem = PortfolioProjectImage & {
    href: string;
};

type ServiceGalleryColumn = {
    speed: number;
    items: ServiceGalleryItem[];
};

const projectBySlug = (slug: string) => {
    const project = portfolioProjects.find((item) => item.slug === slug);

    if (!project) {
        throw new Error(`Unknown portfolio project: ${slug}`);
    }

    return project;
};

const galleryItem = (slug: string, imageIndex?: number): ServiceGalleryItem => {
    const project = projectBySlug(slug);
    const image =
        typeof imageIndex === "number"
            ? project.gallery[imageIndex] ?? project.cover
            : project.cover;

    return {
        ...image,
        href: `/portfolio/${project.slug}`,
    };
};

export const serviceGalleryColumns: ServiceGalleryColumn[] = [
    {
        speed: 0.1,
        items: [galleryItem("bmd"), galleryItem("tedx-uic-2024")],
    },
    {
        speed: 0.8,
        items: [galleryItem("grandezza"), galleryItem("xcopy")],
    },
    {
        speed: 0.1,
        items: [galleryItem("la-blanche-traiteur"), galleryItem("bmd", 10)],
    },
];
