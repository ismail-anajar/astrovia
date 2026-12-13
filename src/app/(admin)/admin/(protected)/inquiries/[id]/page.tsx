import Link from "next/link";
import { notFound } from "next/navigation";

import { ArchiveIcon, ArrowLeftIcon, CheckIcon } from "lucide-react";

import {
  deleteInquiry,
  setInquiryStatus,
} from "@/app/(admin)/admin/actions/inquiries";
import DeleteAction from "@/components/admin/DeleteAction";
import InquiryReplyForm from "@/components/admin/InquiryReplyForm";
import PageHeader from "@/components/admin/PageHeader";
import { InquiryStatusBadge } from "@/components/admin/StatusBadge";
import { Badge } from "@/components/admin/ui/badge";
import { Button } from "@/components/admin/ui/button";
import { Card, CardContent } from "@/components/admin/ui/card";
import { Separator } from "@/components/admin/ui/separator";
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

  const fields = [
    { label: "Email", value: inquiry.email, href: `mailto:${inquiry.email}` },
    {
      label: "Phone",
      value: inquiry.phone || "—",
      href: inquiry.phone
        ? `tel:${inquiry.phone.replace(/[^\d+]/g, "")}`
        : undefined,
    },
    { label: "Company", value: inquiry.company || "—" },
    { label: "Website", value: inquiry.website || "—" },
    { label: "Budget", value: inquiry.budget },
    { label: "Exact budget", value: inquiry.exact || "—" },
    { label: "Timeline", value: inquiry.timeline || "—" },
  ];

  return (
    <>
      <PageHeader title={inquiry.name} description={formatDate(inquiry.createdAt)}>
        <Button variant="outline" render={<Link href="/admin/inquiries" />}>
          <ArrowLeftIcon />
          Back to inquiries
        </Button>
      </PageHeader>

      <Card>
        <CardContent className="grid gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <InquiryStatusBadge status={inquiry.status} />
            <span className="text-sm text-muted-foreground">
              Received {formatDate(inquiry.createdAt)}
            </span>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {fields.map((field) => (
              <div key={field.label} className="grid gap-1">
                <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  {field.label}
                </span>
                {field.href ? (
                  <a
                    href={field.href}
                    className="text-sm transition-colors hover:text-primary"
                  >
                    {field.value}
                  </a>
                ) : (
                  <span className="text-sm">{field.value}</span>
                )}
              </div>
            ))}
          </div>

          <div className="grid gap-2">
            <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Interests
            </span>
            <div className="flex flex-wrap gap-2">
              {inquiry.interests.length === 0 ? (
                <span className="text-sm text-muted-foreground">—</span>
              ) : (
                inquiry.interests.map((interest) => (
                  <Badge key={interest} variant="secondary">
                    {interest}
                  </Badge>
                ))
              )}
            </div>
          </div>

          <div className="grid gap-2">
            <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Message
            </span>
            <div className="rounded-2xl bg-muted/40 p-4 text-sm leading-relaxed whitespace-pre-wrap">
              {inquiry.message}
            </div>
          </div>

          <Card className="border-primary/15 bg-muted/10">
            <CardContent>
              <InquiryReplyForm
                inquiryId={inquiry.id}
                recipientName={inquiry.name}
                recipientEmail={inquiry.email}
              />
            </CardContent>
          </Card>

          <Separator />

          <div className="flex flex-wrap items-center gap-2">
            {inquiry.status !== "READ" ? (
              <form action={setInquiryStatus}>
                <input type="hidden" name="id" value={inquiry.id} />
                <input type="hidden" name="status" value="READ" />
                <Button type="submit" variant="outline">
                  <CheckIcon />
                  Mark as read
                </Button>
              </form>
            ) : null}
            {inquiry.status !== "ARCHIVED" ? (
              <form action={setInquiryStatus}>
                <input type="hidden" name="id" value={inquiry.id} />
                <input type="hidden" name="status" value="ARCHIVED" />
                <Button type="submit" variant="outline">
                  <ArchiveIcon />
                  Archive
                </Button>
              </form>
            ) : null}
            <DeleteAction
              id={inquiry.id}
              itemLabel={`inquiry from ${inquiry.name}`}
              action={deleteInquiry}
              layout="button"
            />
          </div>
        </CardContent>
      </Card>
    </>
  );
}
