import Link from "next/link";

import { ArrowLeftIcon } from "lucide-react";

import PageHeader from "@/components/admin/PageHeader";
import { Button } from "@/components/admin/ui/button";
import { Card, CardContent } from "@/components/admin/ui/card";
import ServiceForm from "@/components/admin/ServiceForm";

export const metadata = { title: "New Service" };

export default function NewServicePage() {
  return (
    <>
      <PageHeader
        title="New service"
        description="Upload an image and publish it to the site."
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
          <ServiceForm />
        </CardContent>
      </Card>
    </>
  );
}
