/**
 * Canonical business details used by metadata, structured data, sitemap,
 * robots.txt, and the llms.txt files.
 *
 * Update this file first when the business details change. Keeping one
 * source of truth prevents Google and AI assistants from seeing conflicting
 * names, URLs, or contact information.
 */
export const siteConfig = {
  name: "Astrovia Agency",
  shortName: "Astrovia",
  legalName: "Astrovia Agency",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://astrovia.agency").replace(
    /\/$/,
    "",
  ),
  locale: "en_US",
  language: "en",
  title: "Astrovia Agency | Branding, Web Design & AI Solutions",
  description:
    "Astrovia Agency is a creative studio building bold brands, high-performing websites and apps, social campaigns, and practical AI solutions.",
  shortDescription:
    "Branding, web design, development, social media, and AI solutions for ambitious brands.",
  tagline: "Brands, websites, and digital experiences that move the needle.",
  email: "hello@astrovia.agency",
  /**
   * Add the real phone number and postal address when they are confirmed.
   * They enable stronger local SEO and LocalBusiness rich results.
   * Example:
   * telephone: "+212 770 010 007",
   * address: {
   *   streetAddress: "158b Avenue de Roma",
   *   addressLocality: "Lisboa",
   *   addressCountry: "PT",
   * },
   */
  telephone: undefined as string | undefined,
  address: undefined as
    | {
        streetAddress: string;
        addressLocality: string;
        postalCode?: string;
        addressRegion?: string;
        addressCountry: string;
      }
    | undefined,
  areaServed: ["Worldwide"],
  /**
   * Add the official social profile URLs (LinkedIn, Instagram, Behance,
   * Dribbble, etc.) so Organization schema can declare them via sameAs.
   */
  social: [] as string[],
  knowsAbout: [
    "Brand strategy",
    "Brand identity",
    "Logo design",
    "UI/UX design",
    "Web design",
    "Web development",
    "E-commerce",
    "Mobile applications",
    "Social media strategy",
    "Content design",
    "AI integration",
    "Workflow automation",
  ],
  keywords: [
    "creative agency",
    "branding agency",
    "brand identity",
    "web design agency",
    "web development",
    "UI/UX design",
    "social media agency",
    "AI solutions",
    "digital agency",
    "Astrovia Agency",
  ],
  ogImage: "/og",
} as const;

export type SiteConfig = typeof siteConfig;
