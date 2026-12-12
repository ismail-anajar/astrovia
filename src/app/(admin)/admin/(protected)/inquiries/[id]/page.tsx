import Link from "next/link";
import { notFound } from "next/navigation";

import {
  deleteInquiry,
  setInquiryStatus,
} from "@/app/(admin)/admin/actions/inquiries";
import { getAdminInquiry } from "@/lib/admin-data";

export const metadata = { title: "Inquiry" };

function formatDate(value: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(value);
}

export default async function AdminInquiryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const inquiry = await getAdminInquiry(Number.parseInt(id, 10));

  if (!inquiry) notFound();

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>{inquiry.name}</h1>
          <p>
            Received {formatDate(inquiry.createdAt)} · {inquiry.status}
          </p>
        </div>
        <Link href="/admin/inquiries" className="admin-btn-secondary">
          Back to inquiries
        </Link>
      </div>

      <div className="admin-card">
        <div className="admin-grid-2">
          <div className="admin-field">
            <span>Email</span>
            <a href={`mailto:${inquiry.email}`}>{inquiry.email}</a>
          </div>
          <div className="admin-field">
            <span>Company</span>
            <p>{inquiry.company || "—"}</p>
          </div>
          <div className="admin-field">
            <span>Website</span>
            <p>{inquiry.website || "—"}</p>
          </div>
          <div className="admin-field">
            <span>Budget</span>
            <p>{inquiry.budget}</p>
          </div>
          <div className="admin-field">
            <span>Exact budget</span>
            <p>{inquiry.exact || "—"}</p>
          </div>
          <div className="admin-field">
            <span>Timeline</span>
            <p>{inquiry.timeline || "—"}</p>
          </div>
        </div>

        <div className="admin-field" style={{ marginTop: 18 }}>
          <span>Interests</span>
          <div className="admin-checks">
            {inquiry.interests.length === 0 ? (
              <p>—</p>
            ) : (
              inquiry.interests.map((interest) => (
                <span key={interest} className="admin-badge is-off">
                  {interest}
                </span>
              ))
            )}
          </div>
        </div>

        <div className="admin-field" style={{ marginTop: 18 }}>
          <span>Message</span>
          <div
            style={{
              whiteSpace: "pre-wrap",
              lineHeight: 1.7,
              fontWeight: 400,
            }}
          >
            {inquiry.message}
          </div>
        </div>

        <div className="admin-form-actions" style={{ marginTop: 24 }}>
          {inquiry.status !== "READ" && (
            <form action={setInquiryStatus}>
              <input type="hidden" name="id" value={inquiry.id} />
              <input type="hidden" name="status" value="READ" />
              <button type="submit" className="admin-btn">
                Mark as read
              </button>
            </form>
          )}
          {inquiry.status !== "ARCHIVED" && (
            <form action={setInquiryStatus}>
              <input type="hidden" name="id" value={inquiry.id} />
              <input type="hidden" name="status" value="ARCHIVED" />
              <button type="submit" className="admin-btn-secondary">
                Archive
              </button>
            </form>
          )}
          <form action={deleteInquiry}>
            <input type="hidden" name="id" value={inquiry.id} />
            <button type="submit" className="admin-btn-danger">
              Delete
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
