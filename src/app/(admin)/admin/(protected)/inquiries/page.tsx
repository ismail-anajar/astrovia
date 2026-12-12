import Link from "next/link";

import { InboxIcon } from "lucide-react";

import EmptyState from "@/components/admin/EmptyState";
import { SuccessNotice } from "@/components/admin/FormBits";
import PageHeader from "@/components/admin/PageHeader";
import { InquiryStatusBadge } from "@/components/admin/StatusBadge";
import DeleteAction from "@/components/admin/DeleteAction";
import { deleteInquiry } from "@/app/(admin)/admin/actions/inquiries";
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
      <PageHeader
        title="Inquiries"
        description="Every contact and team form submission is stored here."
      />

      {params.deleted ? (
        <SuccessNotice>Inquiry deleted.</SuccessNotice>
      ) : null}

      <Card>
        <CardContent>
          {inquiries.length === 0 ? (
            <EmptyState
              icon={InboxIcon}
              title="No inquiries yet"
              description="Contact and team form submissions will appear here."
            />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Budget</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Received</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {inquiries.map((inquiry) => (
                  <TableRow key={inquiry.id}>
                    <TableCell>
                      <div className="grid gap-0.5">
                        <Link
                          href={`/admin/inquiries/${inquiry.id}`}
                          className="font-medium hover:underline"
                        >
                          {inquiry.name}
                        </Link>
                        {inquiry.company ? (
                          <span className="text-xs text-muted-foreground">
                            {inquiry.company}
                          </span>
                        ) : null}
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {inquiry.email}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {inquiry.budget}
                    </TableCell>
                    <TableCell>
                      <InquiryStatusBadge status={inquiry.status} />
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {formatDate(inquiry.createdAt)}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          variant="outline"
                          size="sm"
                          render={
                            <Link href={`/admin/inquiries/${inquiry.id}`} />
                          }
                        >
                          Open
                        </Button>
                        <DeleteAction
                          id={inquiry.id}
                          itemLabel={`inquiry from ${inquiry.name}`}
                          action={deleteInquiry}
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
