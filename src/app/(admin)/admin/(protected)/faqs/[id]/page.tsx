import Link from "next/link";
import { notFound } from "next/navigation";

import FaqForm from "@/components/admin/FaqForm";
import { getAdminFaq } from "@/lib/admin-data";

export const metadata = { title: "Edit FAQ" };

export default async function EditFaqPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const faq = await getAdminFaq(Number.parseInt(id, 10));

  if (!faq) notFound();

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>Edit FAQ</h1>
          <p>Changes appear on /faq immediately.</p>
        </div>
        <Link href="/admin/faqs" className="admin-btn-secondary">
          Back to FAQs
        </Link>
      </div>
      <div className="admin-card">
        <FaqForm
          defaultValues={{
            id: faq.id,
            question: faq.question,
            answer: faq.answer,
            slug: faq.slug,
            sortOrder: faq.sortOrder,
            published: faq.published,
          }}
        />
      </div>
    </>
  );
}
