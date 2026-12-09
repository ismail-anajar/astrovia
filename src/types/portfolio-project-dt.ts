export interface PortfolioProjectImage {
    src: string;
    alt: string;
    width: number;
    height: number;
    caption?: string;
}

export interface PortfolioProject {
    slug: string;
    title: string;
    client: string;
    category: string;
    filters: string[];
    year: string;
    location: string;
    accent: string;
    summary: string;
    description: string[];
    services: string[];
    deliverables: string[];
    cover: PortfolioProjectImage;
    gallery: PortfolioProjectImage[];
}
