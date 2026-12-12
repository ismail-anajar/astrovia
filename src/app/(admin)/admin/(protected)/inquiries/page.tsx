import Link from "next/link";

import { getAdminInquiries } from "@/lib/admin-data";

export const metadata = { title: "Inquiries" };

function formatDate(value: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(value);
}

export default async function AdminInquiriesPage({
  searchParams,
}: {
  searchParams: Promise<{ deleted?: string }>;
}) {
  const [inquiries, params] = await Promise.all([
    getAdminInquiries(),
    searchParams,
  ]);

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>Inquiries</h1>
          <p>Every contact and team form submission is stored here.</p>
        </div>
      </div>

      {params.deleted && (
        <p className="admin-alert admin-alert-success">Inquiry deleted.</p>
      )}

      <div className="admin-card">
        {inquiries.length === 0 ? (
          <p className="admin-empty">No inquiries yet.</p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Budget</th>
                  <th>Status</th>
                  <th>Received</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {inquiries.map((inquiry) => (
                  <tr key={inquiry.id}>
                    <td>
                      <Link href={`/admin/inquiries/${inquiry.id}`}>
                        {inquiry.name}
                      </Link>
                      {inquiry.company && (
                        <div className="admin-preview-meta">
                          {inquiry.company}
                        </div>
                      )}
                    </td>
                    <td>{inquiry.email}</td>
                    <td>{inquiry.budget}</td>
                    <td>
                      <span
                        className={`admin-badge ${inquiry.status === "NEW" ? "is-new" : "is-off"}`}
                      >
                        {inquiry.status}
                      </span>
                    </td>
                    <td>{formatDate(inquiry.createdAt)}</td>
                    <td>
                      <Link
                        href={`/admin/inquiries/${inquiry.id}`}
                        className="admin-btn-link"
                      >
                        Open
                      </Link>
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
