import { FooterSectionDT } from "@/types/custom-dt";
import { siteConfig } from "@/config/site";

export const QUICK_LINKS = [
    { label: "About", href: "/about-us" },
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Team", href: "/team" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
];

export const LEGAL_LINKS = [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms-of-service" },
    { label: "Cookie Policy", href: "/cookie-policy" },
];

const SOCIAL_LABELS: Record<string, string> = {
    behance: "Behance",
    dribbble: "Dribbble",
    facebook: "Facebook",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    twitter: "Twitter",
    x: "X",
    youtube: "YouTube",
};

/**
 * Only render profiles that have a real URL in `siteConfig.social`.
 * Add official URLs there; the footer hides the row until then instead of
 * linking every icon to "#".
 */
export const SOCIAL_PROFILES = siteConfig.social.map((href) => {
    let label = "Profile";

    try {
        const host = new URL(href).hostname.replace(/^www\./, "");
        const key = host.split(".")[0];
        label =
            SOCIAL_LABELS[key] ?? key.charAt(0).toUpperCase() + key.slice(1);
    } catch {
        label = "Profile";
    }

    return { label, href };
});

export const OFFICE_LOCATIONS = ["United States"];

//shop footer section data
export const footerMenuData: FooterSectionDT[] = [
    {
        id: 1,
        title: "STORE",
        delay: ".3",
        links: [
            { label: "Home", href: "#" },
            { label: "About", href: "#" },
            { label: "Journal", href: "#" },
            { label: "Contact", href: "#" },
        ],
    },
    {
        id: 2,
        title: "SHOP",
        delay: ".5",
        links: [
            { label: "All", href: "#" },
            { label: "Lookbook", href: "#" },
            { label: "Collections", href: "#" },
            { label: "Featured", href: "#" },
        ],
    },
    {
        id: 3,
        title: "COLLECTIONS",
        delay: ".7",
        links: [
            { label: "Decors", href: "#" },
            { label: "Furnitures", href: "#" },
            { label: "Ceramic", href: "#" },
            { label: "Lamps", href: "#" },
        ],
    },
    {
        id: 4,
        title: "HELP",
        delay: ".9",
        links: [
            { label: "Contact", href: "#" },
            { label: "Login & Account", href: "#" },
            { label: "Privacy Policy", href: "#" },
            { label: "Refund policy", href: "#" },
        ],
    },
];