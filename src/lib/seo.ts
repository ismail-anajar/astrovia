import type { Metadata, Viewport } from "next";

import { siteConfig } from "@/config/site";

export function absoluteUrl(path = "/"): string {
    return new URL(path, siteConfig.url).toString();
}

const defaultOgImage = {
    url: absoluteUrl(siteConfig.ogImage),
    width: 1200,
    height: 630,
    alt: "Astrovia Agency — branding, web design, video, and AI solutions",
};

function verificationMetadata(): Metadata["verification"] {
    const verification: NonNullable<Metadata["verification"]> = {};

    if (process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION) {
        verification.google = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
    }

    if (process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION) {
        verification.other = {
            "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION,
        };
    }

    return Object.keys(verification).length > 0 ? verification : undefined;
}

/**
 * Root metadata. Page-level metadata is built with `pageMetadata` below,
 * which fills in canonical URLs, Open Graph, and Twitter cards consistently.
 */
export const rootMetadata: Metadata = {
    metadataBase: new URL(siteConfig.url),
    title: {
        default: siteConfig.title,
        template: `%s | ${siteConfig.name}`,
    },
    description: siteConfig.description,
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    category: "Design",
    classification: "Creative agency, branding, web design, video editing, and AI solutions",
    keywords: [...siteConfig.keywords],
    referrer: "origin-when-cross-origin",
    alternates: {
        canonical: "/",
        types: {
            "text/plain": absoluteUrl("/llms.txt"),
        },
    },
    icons: {
        icon: [
            { url: "/assets/img/logo/favicon.png", type: "image/png" },
        ],
        apple: [
            { url: "/assets/img/logo/favicon.png", type: "image/png" },
        ],
    },
    manifest: "/manifest.webmanifest",
    openGraph: {
        type: "website",
        locale: siteConfig.locale,
        url: siteConfig.url,
        siteName: siteConfig.name,
        title: siteConfig.title,
        description: siteConfig.description,
        images: [defaultOgImage],
    },
    twitter: {
        card: "summary_large_image",
        title: siteConfig.title,
        description: siteConfig.description,
        images: [defaultOgImage.url],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
        },
    },
    verification: verificationMetadata(),
};

export const rootViewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    colorScheme: "light",
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#f6f6f6" },
        { media: "(prefers-color-scheme: dark)", color: "#09090b" },
    ],
};

type PageMetadataOptions = {
    title: string;
    description: string;
    path: string;
    keywords?: string[];
    image?: string;
    imageAlt?: string;
    imageWidth?: number;
    imageHeight?: number;
    type?: "website" | "article" | "profile";
    absoluteTitle?: boolean;
    noIndex?: boolean;
};

/**
 * Builds complete metadata for a page: canonical URL, Open Graph, Twitter,
 * keywords, and optional noindex. Use this in every route's `metadata` or
 * `generateMetadata` export.
 */
export function pageMetadata({
    title,
    description,
    path,
    keywords,
    image,
    imageAlt,
    imageWidth,
    imageHeight,
    type = "website",
    absoluteTitle = false,
    noIndex = false,
}: PageMetadataOptions): Metadata {
    const canonical = absoluteUrl(path);
    const imageUrl = image ? absoluteUrl(image) : defaultOgImage.url;
    const resolvedImageAlt =
        imageAlt ?? `${title} — ${siteConfig.name}`;

    const images = image
        ? [
              {
                  url: imageUrl,
                  alt: resolvedImageAlt,
                  ...(imageWidth ? { width: imageWidth } : {}),
                  ...(imageHeight ? { height: imageHeight } : {}),
              },
          ]
        : [defaultOgImage];

    return {
        title: absoluteTitle ? { absolute: title } : title,
        description,
        keywords: keywords ? [...keywords] : undefined,
        alternates: {
            canonical,
            types: {
                "text/plain": absoluteUrl("/llms.txt"),
            },
        },
        openGraph: {
            type,
            locale: siteConfig.locale,
            url: canonical,
            siteName: siteConfig.name,
            title,
            description,
            images,
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [imageUrl],
        },
        ...(noIndex
            ? {
                  robots: {
                      index: false,
                      follow: false,
                      nocache: true,
                  },
              }
            : {}),
    };
}
