import Link from "next/link";

import { CircleHelpIcon, PlusIcon } from "lucide-react";

import { deleteFaq } from "@/app/(admin)/admin/actions/content";
import EmptyState from "@/components/admin/EmptyState";
import { SuccessNotice } from "@/components/admin/FormBits";
import PageHeader from "@/components/admin/PageHeader";
import RowActions from "@/components/admin/RowActions";
import { PublishBadge } from "@/components/admin/StatusBadge";
import { Button } from "@/components/admin/ui/button";
import { Card, CardContent } from "@/components/admin/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/admin/ui/table";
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
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Question</TableHead>
                  <TableHead>Sort</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {faqs.map((faq) => (
                  <TableRow key={faq.id}>
                    <TableCell>
                      <div className="grid gap-0.5">
                        <Link
                          href={`/admin/faqs/${faq.id}`}
                          className="font-medium hover:underline"
                        >
                          {faq.question}
                        </Link>
                        <span className="text-xs text-muted-foreground">
                          {faq.slug}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {faq.sortOrder}
                    </TableCell>
                    <TableCell>
                      <PublishBadge published={faq.published} />
                    </TableCell>
                    <TableCell>
                      <div className="flex justify-end">
                        <RowActions
                          editHref={`/admin/faqs/${faq.id}`}
                          id={faq.id}
                          itemLabel={`FAQ “${faq.question}”`}
                          action={deleteFaq}
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </>
  );
}
