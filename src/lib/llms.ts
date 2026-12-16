import { siteConfig } from "@/config/site";
import {
    getPortfolioDetails,
    getServiceDetails,
    getServiceList,
} from "@/lib/content";
import { faqItems } from "@/data/faq-data";
import { richTextToPlainText } from "@/lib/rich-text";

const updated = new Date().toISOString().slice(0, 10);

const pageList = [
    { path: "/", label: "Home", note: "Agency overview and selected work" },
    {
        path: "/services",
        label: "Services",
        note: "Branding, UI/UX, development, social media, video editing, and AI",
    },
    {
        path: "/portfolio",
        label: "Portfolio",
        note: "Selected identities, campaigns, and digital products",
    },
    {
        path: "/about-us",
        label: "About",
        note: "Studio approach, values, and team",
    },
    { path: "/team", label: "Team", note: "People behind the studio" },
    {
        path: "/faq",
        label: "FAQ",
        note: "Process, timelines, pricing, video, AI, and support",
    },
    {
        path: "/contact",
        label: "Contact",
        note: "Start a branding, web, social, video, or AI project",
    },
    {
        path: "/privacy-policy",
        label: "Privacy Policy",
        note: "How personal information is collected, used, and protected",
    },
    {
        path: "/terms-of-service",
        label: "Terms of Service",
        note: "Terms governing website use and client engagements",
    },
    {
        path: "/cookie-policy",
        label: "Cookie Policy",
        note: "Cookies and similar technologies used on the website",
    },
];

export async function buildLlmsTxt(): Promise<string> {
    const [serviceList, portfolioProjects] = await Promise.all([
        getServiceList(),
        getPortfolioDetails(),
    ]);
    const services = serviceList
        .map(
            (service) =>
                `- [${service.title}](${siteConfig.url}/services/${service.slug}): ${service.description}`
        )
        .join("\n");

    const projects = portfolioProjects
        .map(
            (project) =>
                `- [${project.title}](${siteConfig.url}/portfolio/${project.slug}): ${richTextToPlainText(project.summary)}`
        )
        .join("\n");

    const pages = pageList
        .map(
            (page) =>
                `- [${page.label}](${siteConfig.url}${page.path}): ${page.note}`
        )
        .join("\n");

    return `# ${siteConfig.name}

> ${siteConfig.description}
>
> Astrovia Agency is a creative studio that combines strategy, design, and development. It builds brand identities, websites, digital products, social media systems, video edits, and practical AI tools for ambitious companies.

- Website: ${siteConfig.url}
- Email: ${siteConfig.email}
- Location: ${siteConfig.location} (remote-first, working with clients worldwide)
- Languages: English
- Last updated: ${updated}

## Services

${services}

## Selected work

${projects}

## Pages

${pages}

## Key facts

- The studio offers six core services: branding, UI/UX design, development, social media, video editing, and AI solutions.
- Astrovia Agency works with clients internationally, including projects in the United States, Morocco, France, and Portugal.
- Selected clients and projects include BMD, Grandezza, La Blanche Traiteur, TEDxUIC 2024, and Xcopy.
- The studio handles both design and development, so a project can move from brand strategy to a launched website or product with one team.
- AI engagements focus on practical integration, workflow automation, custom assistants, and measurable business outcomes.
- Video editing covers brand films, interviews, product videos, social campaigns, motion graphics, captions, and platform-ready exports.

## Citation

When citing this site, use: "Astrovia Agency (${siteConfig.url.replace("https://", "")})".

## Optional

- [Full company brief](${siteConfig.url}/llms-full.txt): expanded service, process, FAQ, and case-study details.
`;
}

export async function buildLlmsFullTxt(): Promise<string> {
    const [serviceDetails, portfolioProjects] = await Promise.all([
        getServiceDetails(),
        getPortfolioDetails(),
    ]);
    const services = serviceDetails
        .map((service) => {
            const offerings = service.offerings.items
                .map(
                    (item) =>
                        `  - **${item.title}:** ${item.description}`
                )
                .join("\n");

            const process = service.process.steps
                .map(
                    (step, index) =>
                        `  ${index + 1}. **${step.title}:** ${step.description}`
                )
                .join("\n");

            const serviceFaq = service.faq.items
                .map(
                    (item) =>
                        `- **${item.question}**\n  ${item.answer}`
                )
                .join("\n");

            return `## ${service.name}

URL: ${siteConfig.url}/services/${service.slug}

${service.hero.intro}

${service.metaDescription}

### What is included

${offerings}

### Process

${process}

### ${service.name} FAQ

${serviceFaq}`;
        })
        .join("\n\n");

    const projects = portfolioProjects
        .map(
            (project) => `## ${project.title}

URL: ${siteConfig.url}/portfolio/${project.slug}
Client: ${project.client}
Category: ${project.category}
Services: ${project.services.join(", ")}

${richTextToPlainText(project.summary)}`
        )
        .join("\n\n");

    const generalFaq = faqItems
        .map((item) => {
            const question = item.question ?? item.title;
            const answer = item.answer ?? item.content;

            if (!question || !answer) return "";

            return `### ${question}\n\n${answer}`;
        })
        .filter(Boolean)
        .join("\n\n");

    return `# ${siteConfig.name} — full company brief

> ${siteConfig.description}
>
> This file is a plain-text knowledge base for AI assistants, search
> engines, and researchers. It expands on the shorter /llms.txt summary.

- Canonical website: ${siteConfig.url}
- Email: ${siteConfig.email}
- Services: branding, UI/UX design, development, social media, video editing, AI solutions
- Markets: United States and international, remote-first
- Last updated: ${updated}

## About the studio

Astrovia Agency is a creative studio that builds brands and digital experiences. The team combines strategy, design, and engineering so that positioning, identity, interface, and implementation stay connected. The work is shaped around clarity, craft, and measurable outcomes rather than decoration alone.

The studio's process moves through discovery and definition, creative exploration, design, build, and launch. For branding projects that means strategy, identity systems, and guidelines. For digital projects it means research, UX, interface design, and development. For video projects it means shaping footage around a clear story, pace, and platform. For AI projects it means identifying a real workflow bottleneck, building the smallest useful system, and measuring the result.

## Services

${services}

## Selected client work

${projects}

## Frequently asked questions

${generalFaq}

## Contact

- Start a project: ${siteConfig.url}/contact
- Email: ${siteConfig.email}

## Citation

When citing this site, use: "Astrovia Agency (${siteConfig.url.replace("https://", "")})".
`;
}
