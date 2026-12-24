import type { HomePageContent } from "@/types/site-content";

export const defaultHomePageContent: HomePageContent = {
  heroTitle: "Astrovia Agency",
  heroDescription:
    "We bring creativity, technology & strategy\ntogether to build brands and digital\nexperiences that move businesses forward",
  heroPrimaryLabel: "Explore Our Work",
  heroPrimaryHref: "/portfolio",
  heroSecondaryLabel: "Start A Project",
  heroSecondaryHref: "/contact",
  heroGallery: [
    {
      src: "/assets/img/hero/Xcopy-Cover.jpeg",
      alt: "Xcopy",
      href: "/portfolio/xcopy",
    },
    {
      src: "/assets/img/hero/BMD-Cover-01.jpeg",
      alt: "BMD",
      href: "/portfolio/bmd",
    },
    {
      src: "/assets/img/hero/Eolane-Mockup 1.jpeg",
      alt: "Eolane-Mockup",
      href: "/portfolio",
    },
    {
      src: "/assets/img/hero/Brandezza-Cover 1.jpeg",
      alt: "Grandezza",
      href: "/portfolio/grandezza",
    },
    {
      src: "/assets/img/hero/La-Blanche Cover.jpeg",
      alt: "La Blanche",
      href: "/portfolio/la-blanche-traiteur",
    },
    {
      src: "/assets/img/hero/Ted-X-UIC Cover.jpeg",
      alt: "TedX UIC",
      href: "/portfolio/tedx-uic-2024",
    },
    {
      src: "/assets/img/hero/French-cafe-Cover.jpeg",
      alt: "French-cafe",
      href: "/portfolio",
    },
    {
      src: "/assets/img/hero/Provini-immobilier-Cover.jpeg",
      alt: "Provini Immobilier",
      href: "/portfolio",
    },
    {
      src: "/assets/img/hero/awnup-web-app.png",
      alt: "Awnup",
      href: "/portfolio",
    },
  ],
  aboutIntro:
    "We don't just create digital experiences, we shape bold ideas into meaningful brand connections.",
  aboutCtaLabel: "Discover Our Story",
  aboutCtaHref: "/about-us",
  aboutFeatures: [
    {
      title: "Creative-First Approach",
      description:
        "Every design, app, or campaign starts with a bold idea rooted in originality and purpose.",
      image: "/assets/img/about/creative-First-approach.jpg",
    },
    {
      title: "Tailored Digital Solutions",
      description:
        "We craft digital experiences uniquely aligned with your brand goals and audience needs.",
      image: "/assets/img/about/digital-solutions.jpg",
    },
  ],
  servicesLabel: "What We Do",
  servicesCtaLabel: "Explore Our Services",
  servicesCtaHref: "/services",
  portfolioTitle:
    "At Astrovia, we turn fresh ideas into digital experiences that truly inspire.",
  portfolioCtaLabel: "View All Projects",
  portfolioCtaHref: "/portfolio",
};
