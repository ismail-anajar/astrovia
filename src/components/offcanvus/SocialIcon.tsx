import {
  BehanceIcon,
  DribbleIcon,
  FacebookIcon,
  InstragramIcon,
  LinkdinIcon,
  TwittorIcon,
  YoutubeIcon,
} from "@/svg/SocialIcons";
import { socialLabel } from "@/lib/social";
import type { SocialPlatform } from "@/types/site-content";

export default function SocialIcon({ platform }: { platform: SocialPlatform }) {
  switch (platform) {
    case "instagram":
      return <InstragramIcon />;
    case "dribbble":
      return <DribbleIcon />;
    case "behance":
      return <BehanceIcon />;
    case "youtube":
      return <YoutubeIcon />;
    case "facebook":
      return <FacebookIcon />;
    case "twitter":
    case "x":
      return <TwittorIcon />;
    case "linkedin":
      return <LinkdinIcon />;
    default:
      return <span>{socialLabel(platform)}</span>;
  }
}
