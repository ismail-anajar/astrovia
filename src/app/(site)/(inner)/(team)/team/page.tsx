import { Metadata } from "next";

import TeamArea from "@/components/team/TeamArea";
import TeamIntro from "@/components/team/TeamIntro";
import { getTeamMembers } from "@/lib/content";

export const metadata: Metadata = {
  title: "Team",
};

export default async function TeamPage() {
  const members = await getTeamMembers();

  return (
    <main>
      <TeamIntro />
      <TeamArea members={members} />
    </main>
  );
}
