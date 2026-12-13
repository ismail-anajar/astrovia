import Link from "next/link";

import { ArrowLeftIcon, SaveIcon } from "lucide-react";

import PageHeader from "@/components/admin/PageHeader";
import { Button } from "@/components/admin/ui/button";
import ServiceForm from "@/components/admin/ServiceForm";
import { defaultServiceDetailContent } from "@/lib/service-detail-content";

export const metadata = { title: "New Service" };

export default function NewServicePage() {
  return (
    <>
      <PageHeader
        title="New service"
        description="Start with the basics, then shape the detail page one section at a time."
      >
        <Button
          variant="outline"
          nativeButton={false}
          render={<Link href="/admin/services" />}
        >
          <ArrowLeftIcon />
          Back
        </Button>
        <Button type="submit" form="service-form">
          <SaveIcon />
          Save service
        </Button>
      </PageHeader>
      <ServiceForm
        defaultValues={{ detail: defaultServiceDetailContent({ title: "" }) }}
      />
    </>
  );
}
