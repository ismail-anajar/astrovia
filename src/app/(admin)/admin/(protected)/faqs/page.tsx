import Link from "next/link";

import { deleteFaq } from "@/app/(admin)/admin/actions/content";
import { getAdminFaqs } from "@/lib/admin-data";

export const metadata = { title: "FAQs" };

export default async function AdminFaqsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; deleted?: string }>;
}) {
  const [faqs, params] = await Promise.all([getAdminFaqs(), searchParams]);

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>FAQs</h1>
          <p>Shown in order on /faq.</p>
        </div>
        <Link href="/admin/faqs/new" className="admin-btn">
          Add FAQ
        </Link>
      </div>

      {params.saved && (
        <p className="admin-alert admin-alert-success">FAQ saved.</p>
      )}
      {params.deleted && (
        <p className="admin-alert admin-alert-success">FAQ deleted.</p>
      )}

      <div className="admin-card">
        {faqs.length === 0 ? (
          <p className="admin-empty">No FAQs yet.</p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Question</th>
                  <th>Sort</th>
                  <th>Status</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {faqs.map((faq) => (
                  <tr key={faq.id}>
                    <td>
                      <Link href={`/admin/faqs/${faq.id}`}>{faq.question}</Link>
                      <div className="admin-preview-meta">{faq.slug}</div>
                    </td>
                    <td>{faq.sortOrder}</td>
                    <td>
                      <span
                        className={`admin-badge ${faq.published ? "is-on" : "is-off"}`}
                      >
                        {faq.published ? "Published" : "Draft"}
                      </span>
                    </td>
                    <td>
                      <div className="admin-row-actions">
                        <Link
                          href={`/admin/faqs/${faq.id}`}
                          className="admin-btn-link"
                        >
                          Edit
                        </Link>
                        <form action={deleteFaq}>
                          <input type="hidden" name="id" value={faq.id} />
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
