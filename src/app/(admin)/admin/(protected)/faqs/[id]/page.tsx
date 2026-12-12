import Link from "next/link";
import { notFound } from "next/navigation";

import { ArrowLeftIcon } from "lucide-react";

import FaqForm from "@/components/admin/FaqForm";
import PageHeader from "@/components/admin/PageHeader";
import { Button } from "@/components/admin/ui/button";
import { Card, CardContent } from "@/components/admin/ui/card";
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
      <PageHeader
        title="Edit FAQ"
        description="Changes appear on /faq immediately."
      >
        <Button variant="outline" render={<Link href="/admin/faqs" />}>
          <ArrowLeftIcon />
          Back to FAQs
        </Button>
      </PageHeader>
      <Card>
        <CardContent>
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
        </CardContent>
      </Card>
    </>
  );
}
