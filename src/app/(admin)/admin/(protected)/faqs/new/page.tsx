import Link from "next/link";

import FaqForm from "@/components/admin/FaqForm";

export const metadata = { title: "New FAQ" };

export default function NewFaqPage() {
  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>New FAQ</h1>
          <p>Write the question and answer exactly as they should appear.</p>
        </div>
        <Link href="/admin/faqs" className="admin-btn-secondary">
          Back to FAQs
        </Link>
      </div>
      <div className="admin-card">
        <FaqForm />
      </div>
    </>
  );
}
