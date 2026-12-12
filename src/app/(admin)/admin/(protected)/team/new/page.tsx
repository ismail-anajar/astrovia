import Link from "next/link";

import TeamForm from "@/components/admin/TeamForm";

export const metadata = { title: "New Team Member" };

export default function NewTeamMemberPage() {
  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>New team member</h1>
          <p>Add details, experience, skills, and a WebP portrait.</p>
        </div>
        <Link href="/admin/team" className="admin-btn-secondary">
          Back to team
        </Link>
      </div>
      <div className="admin-card">
        <TeamForm />
      </div>
    </>
  );
}
