import { Metadata } from "next";
import { notFound } from "next/navigation";

import TeamDetailsArea from "@/components/team/TeamDetailsArea";
import { getTeamMemberById } from "@/lib/content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const member = await getTeamMemberById(Number.parseInt(id, 10));

  return { title: member ? `${member.name} — ${member.role}` : "Team Member" };
}

export default async function TeamDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const memberId = Number.parseInt(id, 10);
  const member = await getTeamMemberById(memberId);

  if (!member) {
    notFound();
  }

  return (
    <main>
      <TeamDetailsArea member={member} />
    </main>
  );
}
