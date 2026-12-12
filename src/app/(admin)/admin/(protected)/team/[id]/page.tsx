import Link from "next/link";
import { notFound } from "next/navigation";

import { ArrowLeftIcon } from "lucide-react";

import PageHeader from "@/components/admin/PageHeader";
import { Button } from "@/components/admin/ui/button";
import { Card, CardContent } from "@/components/admin/ui/card";
import TeamForm from "@/components/admin/TeamForm";
import { getAdminTeamMember } from "@/lib/admin-data";

export const metadata = { title: "Edit Team Member" };

export default async function EditTeamMemberPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const member = await getAdminTeamMember(Number.parseInt(id, 10));

  if (!member) notFound();

  return (
    <>
      <PageHeader
        title="Edit team member"
        description="Changes appear on /team and the member detail page."
      >
        <Button variant="outline" render={<Link href="/admin/team" />}>
          <ArrowLeftIcon />
          Back to team
        </Button>
      </PageHeader>
      <Card>
        <CardContent>
          <TeamForm
            defaultValues={{
              id: member.id,
              name: member.name,
              slug: member.slug,
              role: member.role,
              image: member.image,
              imageKey: member.imageKey,
              phone: member.phone,
              email: member.email,
              description: member.description,
              details: member.details,
              experience: member.experience,
              skills: member.skills,
              sortOrder: member.sortOrder,
              published: member.published,
            }}
          />
        </CardContent>
      </Card>
    </>
  );
}
