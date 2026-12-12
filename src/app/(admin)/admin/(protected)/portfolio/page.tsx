import Image from "next/image";
import Link from "next/link";

import { deletePortfolioProject } from "@/app/(admin)/admin/actions/content";
import { getAdminPortfolioProjects } from "@/lib/admin-data";

export const metadata = { title: "Portfolio" };

export default async function AdminPortfolioPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; deleted?: string }>;
}) {
  const [projects, params] = await Promise.all([
    getAdminPortfolioProjects(),
    searchParams,
  ]);

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>Portfolio</h1>
          <p>Home order controls the four home projects; grid order controls /portfolio.</p>
        </div>
        <Link href="/admin/portfolio/new" className="admin-btn">
          Add project
        </Link>
      </div>

      {params.saved && (
        <p className="admin-alert admin-alert-success">Project saved.</p>
      )}
      {params.deleted && (
        <p className="admin-alert admin-alert-success">Project deleted.</p>
      )}

      <div className="admin-card">
        {projects.length === 0 ? (
          <p className="admin-empty">No projects yet.</p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Title</th>
                  <th>Home</th>
                  <th>Grid</th>
                  <th>Status</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {projects.map((project) => (
                  <tr key={project.id}>
                    <td>
                      <Image
                        className="admin-table-thumb"
                        src={project.image}
                        alt=""
                        width={56}
                        height={44}
                        unoptimized
                      />
                    </td>
                    <td>
                      <Link href={`/admin/portfolio/${project.id}`}>
                        {project.title}
                      </Link>
                      <div className="admin-preview-meta">{project.slug}</div>
                    </td>
                    <td>{project.homeOrder ?? "—"}</td>
                    <td>{project.gridOrder ?? "—"}</td>
                    <td>
                      <span
                        className={`admin-badge ${project.published ? "is-on" : "is-off"}`}
                      >
                        {project.published ? "Published" : "Draft"}
                      </span>
                    </td>
                    <td>
                      <div className="admin-row-actions">
                        <Link
                          href={`/admin/portfolio/${project.id}`}
                          className="admin-btn-link"
                        >
                          Edit
                        </Link>
                        <form action={deletePortfolioProject}>
                          <input type="hidden" name="id" value={project.id} />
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
