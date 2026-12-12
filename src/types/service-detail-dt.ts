export type ServiceSlug =
    | "branding"
    | "ui-ux-design"
    | "development"
    | "social-media"
    | "ai-solutions"
    | "video-editing";

export interface ServiceDetailImage {
    src: string;
    alt: string;
}

export interface ServiceProcessStep {
    title: string;
    description: string;
}

export interface ServiceOffering {
    title: string;
    description: string;
}

export interface ServiceFaq {
    question: string;
    answer: string;
}

export interface ServiceDetail {
    slug: ServiceSlug;
    index: string;
    name: string;
    metaTitle: string;
    metaDescription: string;
    keywords: string[];
    hero: {
        eyebrow: string;
        title: string;
        intro: string;
        highlights: string[];
        ctaLabel: string;
        image: ServiceDetailImage;
    };
    banner: ServiceDetailImage;
    process: {
        eyebrow: string;
        title: string;
        description: string;
        steps: ServiceProcessStep[];
    };
    offerings: {
        eyebrow: string;
        title: string;
        intro: string;
        items: ServiceOffering[];
    };
    faq: {
        eyebrow: string;
        title: string;
        items: ServiceFaq[];
    };
    message: {
        eyebrow: string;
        title: string;
        description: string;
        image: ServiceDetailImage;
    };
    cta: {
        eyebrow: string;
        title: string;
        description: string;
        buttonLabel: string;
    };
}
