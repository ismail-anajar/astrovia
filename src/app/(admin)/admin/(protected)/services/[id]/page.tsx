import Link from "next/link";
import { notFound } from "next/navigation";

import { ArrowLeftIcon, ExternalLinkIcon, SaveIcon } from "lucide-react";

import PageHeader from "@/components/admin/PageHeader";
import { Button } from "@/components/admin/ui/button";
import ServiceForm from "@/components/admin/ServiceForm";
import { getAdminService } from "@/lib/admin-data";
import { resolveServiceDetailContent } from "@/lib/service-detail-content";

export const metadata = { title: "Edit Service" };

export default async function EditServicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const service = await getAdminService(Number.parseInt(id, 10));

  if (!service) notFound();

  const detail = resolveServiceDetailContent({
    slug: service.slug,
    title: service.title,
    description: service.description,
    image: service.image,
    detailContent: service.detailContent,
  });

  return (
    <>
      <PageHeader
        title="Edit service"
        description="Changes appear on the public site as soon as you save."
      >
        <Button
          variant="outline"
          nativeButton={false}
          render={<Link href="/admin/services" />}
        >
          <ArrowLeftIcon />
          Back
        </Button>
        <Button
          variant="outline"
          nativeButton={false}
          render={
            <Link
              href={`/services/${service.slug}`}
              target="_blank"
              rel="noreferrer"
            />
          }
        >
          <ExternalLinkIcon />
          View page
        </Button>
        <Button type="submit" form="service-form">
          <SaveIcon />
          Save service
        </Button>
      </PageHeader>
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
          detail,
        }}
      />
    </>
  );
}
