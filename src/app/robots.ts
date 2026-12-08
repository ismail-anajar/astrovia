import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";

const aiCrawlers = [
    // OpenAI
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    // Anthropic
    "ClaudeBot",
    "Claude-User",
    "Claude-SearchBot",
    "anthropic-ai",
    // Perplexity
    "PerplexityBot",
    "Perplexity-User",
    // Google / Gemini
    "Google-Extended",
    // Microsoft / Copilot
    "Bingbot",
    "BingPreview",
    // Apple
    "Applebot",
    "Applebot-Extended",
    // Meta
    "meta-externalagent",
    "FacebookBot",
    // Common Crawl and other AI/search ecosystems
    "CCBot",
    "Amazonbot",
    "cohere-ai",
    "DuckAssistBot",
    "YouBot",
    "MistralAI-User",
];

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: "*",
                allow: "/",
                disallow: ["/api/", "/profile/"],
            },
            {
                // Explicitly welcome AI search and assistant crawlers so
                // Astrovia can be retrieved and cited by LLM products.
                userAgent: aiCrawlers,
                allow: "/",
                disallow: ["/api/", "/profile/"],
            },
        ],
        sitemap: `${siteConfig.url}/sitemap.xml`,
        host: siteConfig.url,
    };
}
