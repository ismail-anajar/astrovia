import Image from "next/image";
import Link from "next/link";

import { deleteService } from "@/app/(admin)/admin/actions/content";
import { getAdminServices } from "@/lib/admin-data";

export const metadata = { title: "Services" };

export default async function AdminServicesPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; deleted?: string }>;
}) {
  const [services, params] = await Promise.all([
    getAdminServices(),
    searchParams,
  ]);

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>Services</h1>
          <p>These entries power the home page and /services.</p>
        </div>
        <Link href="/admin/services/new" className="admin-btn">
          Add service
        </Link>
      </div>

      {params.saved && (
        <p className="admin-alert admin-alert-success">Service saved.</p>
      )}
      {params.deleted && (
        <p className="admin-alert admin-alert-success">Service deleted.</p>
      )}

      <div className="admin-card">
        {services.length === 0 ? (
          <p className="admin-empty">No services yet.</p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Title</th>
                  <th>Sort</th>
                  <th>Status</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {services.map((service) => (
                  <tr key={service.id}>
                    <td>
                      {service.image ? (
                        <Image
                          className="admin-table-thumb"
                          src={service.image}
                          alt=""
                          width={56}
                          height={44}
                          unoptimized
                        />
                      ) : (
                        <span className="admin-badge is-off">None</span>
                      )}
                    </td>
                    <td>
                      <Link href={`/admin/services/${service.id}`}>
                        {service.title}
                      </Link>
                      <div className="admin-preview-meta">{service.slug}</div>
                    </td>
                    <td>{service.sortOrder}</td>
                    <td>
                      <span
                        className={`admin-badge ${service.published ? "is-on" : "is-off"}`}
                      >
                        {service.published ? "Published" : "Draft"}
                      </span>
                    </td>
                    <td>
                      <div className="admin-row-actions">
                        <Link
                          href={`/admin/services/${service.id}`}
                          className="admin-btn-link"
                        >
                          Edit
                        </Link>
                        <form action={deleteService}>
                          <input type="hidden" name="id" value={service.id} />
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
