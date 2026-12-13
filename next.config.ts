import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    poweredByHeader: false,
    images: {
        formats: ["image/avif", "image/webp"],
        minimumCacheTTL: 60 * 60 * 24 * 30,
        remotePatterns: [
            // UploadThing serves uploaded admin images from these hosts.
            { protocol: "https", hostname: "**.ufs.sh" },
            { protocol: "https", hostname: "ufs.sh" },
            { protocol: "https", hostname: "utfs.io" },
        ],
    },
    experimental: {
        globalNotFound: true,
        agentUpgrade: "latest",
    },
    turbopack: {
        rules: {
            // Tailwind is scoped to the admin stylesheet only. The condition
            // keeps every other CSS file on Next's built-in pipeline.
            "*.css": {
                condition: {
                    all: [
                        { not: "foreign" },
                        { path: /^src[\\/]styles[\\/]admin\.css$/ },
                    ],
                },
                loaders: ["@tailwindcss/turbopack"],
            },
        },
    },
    async redirects() {
        return [
            // Common legacy and template URLs still linked from old pages,
            // social profiles, or search results. Permanent redirects preserve
            // link equity and prevent soft-404s.
            { source: "/home", destination: "/", permanent: true },
            { source: "/contact-us", destination: "/contact", permanent: true },
            { source: "/about", destination: "/about-us", permanent: true },
            { source: "/service", destination: "/services", permanent: true },
            { source: "/service-2", destination: "/services", permanent: true },
            {
                source: "/service-details",
                destination: "/services",
                permanent: true,
            },
            { source: "/projects", destination: "/portfolio", permanent: true },
            { source: "/work", destination: "/portfolio", permanent: true },
            {
                source: "/portfolio-details",
                destination: "/portfolio",
                permanent: true,
            },
            { source: "/team-details", destination: "/team", permanent: true },
            { source: "/faqs", destination: "/faq", permanent: true },
        ];
    },
};

export default nextConfig;
