export type FooterLink = {
  label: string;
  href: string;
};

export type SocialPlatform =
  | "behance"
  | "dribbble"
  | "facebook"
  | "instagram"
  | "linkedin"
  | "tiktok"
  | "twitter"
  | "x"
  | "youtube"
  | "website";

export type SocialLink = {
  platform: SocialPlatform;
  url: string;
};

export type HeroGalleryItem = {
  src: string;
  alt: string;
  href: string;
};

export type HomeFeature = {
  title: string;
  description: string;
  image: string;
};

export type HomePageContent = {
  heroTitle: string;
  heroDescription: string;
  heroPrimaryLabel: string;
  heroPrimaryHref: string;
  heroSecondaryLabel: string;
  heroSecondaryHref: string;
  heroGallery: HeroGalleryItem[];
  aboutIntro: string;
  aboutCtaLabel: string;
  aboutCtaHref: string;
  aboutFeatures: HomeFeature[];
  servicesLabel: string;
  servicesCtaLabel: string;
  servicesCtaHref: string;
  portfolioTitle: string;
  portfolioCtaLabel: string;
  portfolioCtaHref: string;
};

export type SiteSettings = {
  footerTagline: string;
  footerEmail: string;
  footerPhone: string;
  footerBigText: string;
  footerBigTextHref: string;
  footerPoweredBy: string;
  footerCopyright: string;
  quickLinks: FooterLink[];
  legalLinks: FooterLink[];
  socialLinks: SocialLink[];
};
