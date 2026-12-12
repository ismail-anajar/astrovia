import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: siteConfig.name,
        short_name: siteConfig.shortName,
        description: siteConfig.description,
        start_url: "/",
        display: "standalone",
        background_color: "#f6f6f6",
        theme_color: "#09090b",
        lang: siteConfig.language,
        icons: [
            {
                src: "/assets/img/logo/favicon.png",
                sizes: "1530x1536",
                type: "image/png",
                purpose: "any",
            },
        ],
    };
}
