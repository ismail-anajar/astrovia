import Link from "next/link";

import { CircleHelpIcon, PlusIcon } from "lucide-react";

import {
  deleteFaq,
  reorderFaqs,
} from "@/app/(admin)/admin/actions/content";
import EmptyState from "@/components/admin/EmptyState";
import { SuccessNotice } from "@/components/admin/FormBits";
import PageHeader from "@/components/admin/PageHeader";
import RowActions from "@/components/admin/RowActions";
import SortableAdminTable from "@/components/admin/SortableAdminTable";
import { PublishBadge } from "@/components/admin/StatusBadge";
import { Button } from "@/components/admin/ui/button";
import { Card, CardContent } from "@/components/admin/ui/card";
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
      <PageHeader
        title="FAQs"
        description="Shown in order on /faq."
      >
        <Button render={<Link href="/admin/faqs/new" />}>
          <PlusIcon />
          Add FAQ
        </Button>
      </PageHeader>

      {params.saved ? <SuccessNotice>FAQ saved.</SuccessNotice> : null}
      {params.deleted ? <SuccessNotice>FAQ deleted.</SuccessNotice> : null}

      <Card>
        <CardContent>
          {faqs.length === 0 ? (
            <EmptyState
              icon={CircleHelpIcon}
              title="No FAQs yet"
              description="Add answers to the questions your clients ask most."
              action={
                <Button
                  variant="outline"
                  render={<Link href="/admin/faqs/new" />}
                >
                  <PlusIcon />
                  Add FAQ
                </Button>
              }
            />
          ) : (
            <SortableAdminTable
              headers={["Question", "Sort", "Status", "Actions"]}
              itemNoun="FAQ"
              onSaveOrder={reorderFaqs}
              rows={faqs.map((faq) => ({
                id: faq.id,
                label: faq.question,
                cells: [
                  <div key="question" className="grid gap-0.5">
                    <Link
                      href={`/admin/faqs/${faq.id}`}
                      className="font-medium hover:underline"
                    >
                      {faq.question}
                    </Link>
                    <span className="text-xs text-muted-foreground">
                      {faq.slug}
                    </span>
                  </div>,
                  <span
                    key="sort"
                    className="text-muted-foreground tabular-nums"
                  >
                    {faq.sortOrder}
                  </span>,
                  <PublishBadge key="status" published={faq.published} />,
                  <div key="actions" className="flex justify-end">
                    <RowActions
                      editHref={`/admin/faqs/${faq.id}`}
                      id={faq.id}
                      itemLabel={`FAQ “${faq.question}”`}
                      action={deleteFaq}
                    />
                  </div>,
                ],
              }))}
            />
          )}
        </CardContent>
      </Card>
    </>
  );
}
