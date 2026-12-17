import Image from "@/components/shared/AppImage";
import Link from "next/link";

import { BriefcaseBusinessIcon, LayoutPanelTopIcon, PlusIcon } from "lucide-react";

import EmptyState from "@/components/admin/EmptyState";
import PageHeader from "@/components/admin/PageHeader";
import RowActions from "@/components/admin/RowActions";
import ServicePublishSwitch from "@/components/admin/ServicePublishSwitch";
import SortableAdminTable from "@/components/admin/SortableAdminTable";
import {
  deleteService,
  reorderServices,
} from "@/app/(admin)/admin/actions/content";
import { Button } from "@/components/admin/ui/button";
import { Card, CardContent } from "@/components/admin/ui/card";
import { SuccessNotice } from "@/components/admin/FormBits";
import { getAdminServices } from "@/lib/admin-data";

export const metadata = { title: "Services" };

export default async function AdminServicesPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; deleted?: string }>;
}) {
  const [services, params] = await Promise.all([
    getAdminServices(),
    searchParams,
  ]);

  return (
    <>
      <PageHeader
        title="Services"
        description="These entries power the home page, /services, and their detail pages."
      >
        <Button
          variant="outline"
          nativeButton={false}
          render={<Link href="/admin/services/page" />}
        >
          <LayoutPanelTopIcon />
          Edit page
        </Button>
        <Button
          nativeButton={false}
          render={<Link href="/admin/services/new" />}
        >
          <PlusIcon />
          Add service
        </Button>
      </PageHeader>

      {params.saved ? <SuccessNotice>Changes saved.</SuccessNotice> : null}
      {params.deleted ? (
        <SuccessNotice>Service deleted.</SuccessNotice>
      ) : null}

      <Card>
        <CardContent>
          {services.length === 0 ? (
            <EmptyState
              icon={BriefcaseBusinessIcon}
              title="No services yet"
              description="Add your first service to feature it on the public site."
              action={
                <Button
                  variant="outline"
                  nativeButton={false}
                  render={<Link href="/admin/services/new" />}
                >
                  <PlusIcon />
                  Add service
                </Button>
              }
            />
          ) : (
            <SortableAdminTable
              headers={["Service", "Sort", "Status", "Actions"]}
              itemNoun="service"
              onSaveOrder={reorderServices}
              rows={services.map((service) => ({
                id: service.id,
                label: service.title,
                cells: [
                  <div key="service" className="flex items-center gap-3">
                    {service.image ? (
                      <Image
                        className="h-11 w-14 rounded-lg object-cover ring-1 ring-foreground/5"
                        src={service.image}
                        alt=""
                        width={56}
                        height={44}
                        unoptimized
                      />
                    ) : (
                      <div className="flex h-11 w-14 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                        <BriefcaseBusinessIcon className="size-4" />
                      </div>
                    )}
                    <div className="grid gap-0.5">
                      <Link
                        href={`/admin/services/${service.id}`}
                        className="font-medium hover:underline"
                      >
                        {service.title}
                      </Link>
                      <span className="text-xs text-muted-foreground">
                        {service.slug}
                      </span>
                    </div>
                  </div>,
                  <span
                    key="sort"
                    className="text-muted-foreground tabular-nums"
                  >
                    {service.sortOrder}
                  </span>,
                  <ServicePublishSwitch
                    key="status"
                    id={service.id}
                    title={service.title}
                    published={service.published}
                  />,
                  <div key="actions" className="flex justify-end">
                    <RowActions
                      editHref={`/admin/services/${service.id}`}
                      id={service.id}
                      itemLabel={`service “${service.title}”`}
                      action={deleteService}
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
