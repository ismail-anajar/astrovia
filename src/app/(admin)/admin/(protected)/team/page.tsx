import Image from "next/image";
import Link from "next/link";

import { deleteTeamMember } from "@/app/(admin)/admin/actions/content";
import { getAdminTeamMembers } from "@/lib/admin-data";

export const metadata = { title: "Team" };

export default async function AdminTeamPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; deleted?: string }>;
}) {
  const [members, params] = await Promise.all([
    getAdminTeamMembers(),
    searchParams,
  ]);

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>Team</h1>
          <p>Team cards and detail pages are generated from these rows.</p>
        </div>
        <Link href="/admin/team/new" className="admin-btn">
          Add team member
        </Link>
      </div>

      {params.saved && (
        <p className="admin-alert admin-alert-success">Team member saved.</p>
      )}
      {params.deleted && (
        <p className="admin-alert admin-alert-success">Team member deleted.</p>
      )}

      <div className="admin-card">
        {members.length === 0 ? (
          <p className="admin-empty">No team members yet.</p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Role</th>
                  <th>Sort</th>
                  <th>Status</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {members.map((member) => (
                  <tr key={member.id}>
                    <td>
                      <Image
                        className="admin-table-thumb"
                        src={member.image}
                        alt=""
                        width={56}
                        height={44}
                        unoptimized
                      />
                    </td>
                    <td>
                      <Link href={`/admin/team/${member.id}`}>
                        {member.name}
                      </Link>
                      <div className="admin-preview-meta">{member.slug}</div>
                    </td>
                    <td>{member.role}</td>
                    <td>{member.sortOrder}</td>
                    <td>
                      <span
                        className={`admin-badge ${member.published ? "is-on" : "is-off"}`}
                      >
                        {member.published ? "Published" : "Draft"}
                      </span>
                    </td>
                    <td>
                      <div className="admin-row-actions">
                        <Link
                          href={`/admin/team/${member.id}`}
                          className="admin-btn-link"
                        >
                          Edit
                        </Link>
                        <form action={deleteTeamMember}>
                          <input type="hidden" name="id" value={member.id} />
                          <button type="submit" className="admin-btn-link">
                            Delete
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
