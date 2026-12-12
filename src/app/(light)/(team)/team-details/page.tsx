import { permanentRedirect } from "next/navigation";

/**
 * This index previously rendered member #1 and duplicated the canonical
 * /team-details/[slug] page. Send visitors and crawlers to the team overview.
 */
export default function TeamDetailsIndex() {
    permanentRedirect("/team");
}
