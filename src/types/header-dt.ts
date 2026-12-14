
import type { SocialLink } from "@/types/site-content";

type LogoType = "default" | "brand";
type StyleVariant = "default" | "cs";

export interface PageHeaderProps {
    hideMainMenu?: boolean;
    sideColumnClass?: string;
    useSecondaryMenu?: boolean;
    styleVariant?: StyleVariant;
    logoType?: LogoType;
    socialLinks?: SocialLink[];
    contactEmail?: string;
}