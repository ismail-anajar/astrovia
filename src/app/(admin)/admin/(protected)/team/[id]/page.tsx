import Link from "next/link";
import { notFound } from "next/navigation";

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
      <div className="admin-page-head">
        <div>
          <h1>Edit team member</h1>
          <p>Changes appear on /team and the member detail page.</p>
        </div>
        <Link href="/admin/team" className="admin-btn-secondary">
          Back to team
        </Link>
      </div>
      <div className="admin-card">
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
      </div>
    </>
  );
}
