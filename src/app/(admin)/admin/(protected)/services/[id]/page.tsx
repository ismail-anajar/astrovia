import Link from "next/link";
import { notFound } from "next/navigation";

import { ArrowLeftIcon } from "lucide-react";

import PageHeader from "@/components/admin/PageHeader";
import { Button } from "@/components/admin/ui/button";
import { Card, CardContent } from "@/components/admin/ui/card";
import ServiceForm from "@/components/admin/ServiceForm";
import { getAdminService } from "@/lib/admin-data";

export const metadata = { title: "Edit Service" };

export default async function EditServicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const service = await getAdminService(Number.parseInt(id, 10));

  if (!service) notFound();

  return (
    <>
      <PageHeader
        title="Edit service"
        description="Changes appear on the public site immediately."
      >
        <Button
          variant="outline"
          render={<Link href="/admin/services" />}
        >
          <ArrowLeftIcon />
          Back to services
        </Button>
      </PageHeader>
      <Card>
        <CardContent>
          <ServiceForm
            defaultValues={{
              id: service.id,
              title: service.title,
              slug: service.slug,
              description: service.description,
              image: service.image,
              imageKey: service.imageKey,
              sortOrder: service.sortOrder,
              published: service.published,
            }}
          />
        </CardContent>
      </Card>
    </>
  );
}
