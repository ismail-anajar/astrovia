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
  title: "Astrovia Agency | Branding, Web Design, Video & AI",
  description:
    "Astrovia Agency is a creative studio building bold brands, high-performing websites and apps, social campaigns, video, and practical AI solutions.",
  shortDescription:
    "Branding, web design, development, social media, video editing, and AI solutions for ambitious brands.",
  tagline: "Brands, websites, and digital experiences that move the needle.",
  email: "astroviaagency@gmail.com",
  location: "United States",
  /**
   * Add the street address and city when they are confirmed. They enable
   * stronger local SEO and LocalBusiness rich results.
   * Example:
   * telephone: "+1 555 010 0000",
   * address: {
   *   streetAddress: "123 Main Street",
   *   addressLocality: "New York",
   *   addressRegion: "NY",
   *   postalCode: "10001",
   *   addressCountry: "US",
   * },
   */
  telephone: undefined as string | undefined,
  address: {
    addressCountry: "US",
  } as
    | {
        streetAddress?: string;
        addressLocality?: string;
        postalCode?: string;
        addressRegion?: string;
        addressCountry: string;
      }
    | undefined,
  areaServed: ["United States", "Worldwide"],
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
    "Video editing",
    "Motion graphics",
    "Short-form video",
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
    "video editing agency",
    "motion graphics",
    "AI solutions",
    "digital agency",
    "Astrovia Agency",
  ],
  ogImage: "/og",
} as const;

export type SiteConfig = typeof siteConfig;
