export interface ServiceDetailImage {
    src: string;
    alt: string;
    /** UploadThing key, present only for images uploaded through the admin. */
    key?: string;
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

/**
 * The portion of a service detail page that is edited in the admin.
 * Slug and name live on the `Service` row itself.
 */
export interface ServiceDetailContent {
    index: string;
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

export interface ServiceDetail extends ServiceDetailContent {
    slug: string;
    name: string;
}
