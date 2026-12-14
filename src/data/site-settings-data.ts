import { LEGAL_LINKS, QUICK_LINKS } from "@/data/footer-data";
import type { SiteSettings } from "@/types/site-content";

export const defaultSiteSettings: SiteSettings = {
  footerTagline: "Searching for exceptional talents?",
  footerEmail: "astroviaagency@gmail.com",
  footerPhone: "+1 (718) 708-3855",
  footerBigText: "Say Hello!",
  footerBigTextHref: "/contact",
  footerPoweredBy: "Powered by Astrovia Agency",
  footerCopyright: "Copyright © {year} Astrovia Agency.",
  quickLinks: QUICK_LINKS.map((link) => ({ ...link })),
  legalLinks: LEGAL_LINKS.map((link) => ({ ...link })),
  socialLinks: [],
};
