import Link from "next/link";

import { getAdminCounts, getAdminInquiries } from "@/lib/admin-data";

export const metadata = { title: "Dashboard" };

export default async function AdminDashboardPage() {
  const [counts, inquiries] = await Promise.all([
    getAdminCounts(),
    getAdminInquiries(),
  ]);

  const recent = inquiries.slice(0, 5);

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>Dashboard</h1>
          <p>Everything published on astrovia.agency is managed here.</p>
        </div>
        <Link href="/admin/portfolio/new" className="admin-btn">
          Add project
        </Link>
      </div>

      <div className="admin-stats">
        <Link href="/admin/services" className="admin-stat">
          <span>Services</span>
          <strong>{counts.services}</strong>
        </Link>
        <Link href="/admin/team" className="admin-stat">
          <span>Team</span>
          <strong>{counts.team}</strong>
        </Link>
        <Link href="/admin/portfolio" className="admin-stat">
          <span>Projects</span>
          <strong>{counts.portfolio}</strong>
        </Link>
        <Link href="/admin/faqs" className="admin-stat">
          <span>FAQs</span>
          <strong>{counts.faqs}</strong>
        </Link>
        <Link href="/admin/inquiries" className="admin-stat">
          <span>Inquiries</span>
          <strong>{counts.inquiries}</strong>
        </Link>
        <Link href="/admin/inquiries" className="admin-stat">
          <span>New inquiries</span>
          <strong>{counts.newInquiries}</strong>
        </Link>
      </div>

      <div className="admin-card">
        <div className="admin-page-head" style={{ marginBottom: 8 }}>
          <div>
            <h2 style={{ margin: 0, fontSize: 18 }}>Recent inquiries</h2>
            <p>Contact and team forms submit straight to the database.</p>
          </div>
          <Link href="/admin/inquiries" className="admin-btn-link">
            View all
          </Link>
        </div>

        {recent.length === 0 ? (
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
                </tr>
              </thead>
              <tbody>
                {recent.map((inquiry) => (
                  <tr key={inquiry.id}>
                    <td>
                      <Link href={`/admin/inquiries/${inquiry.id}`}>
                        {inquiry.name}
                      </Link>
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
