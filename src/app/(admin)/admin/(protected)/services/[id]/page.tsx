import Link from "next/link";
import { notFound } from "next/navigation";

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
      <div className="admin-page-head">
        <div>
          <h1>Edit service</h1>
          <p>Changes appear on the public site immediately.</p>
        </div>
        <Link href="/admin/services" className="admin-btn-secondary">
          Back to services
        </Link>
      </div>
      <div className="admin-card">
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
      </div>
    </>
  );
}
