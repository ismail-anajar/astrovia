import Link from "next/link";

import { ArrowLeftIcon, SaveIcon } from "lucide-react";

import PageHeader from "@/components/admin/PageHeader";
import PortfolioForm from "@/components/admin/PortfolioForm";
import { Button } from "@/components/admin/ui/button";
import { Card, CardContent } from "@/components/admin/ui/card";
import { getAdminServiceOptions } from "@/lib/admin-data";

export const metadata = { title: "New Project" };

export default async function NewPortfolioProjectPage() {
  const serviceOptions = await getAdminServiceOptions();
  const filterOptions = serviceOptions.map((service) => ({
    key: service.slug,
    label: service.title,
  }));

  return (
    <>
      <PageHeader
        title="New project"
        description="Set a home order, grid order, or both to place the project."
      >
        <Button
          variant="outline"
          render={<Link href="/admin/portfolio" />}
        >
          <ArrowLeftIcon />
          Back to portfolio
        </Button>
        <Button type="submit" form="portfolio-form">
          <SaveIcon />
          Save project
        </Button>
      </PageHeader>
      <Card>
        <CardContent>
          <PortfolioForm filterOptions={filterOptions} />
        </CardContent>
      </Card>
    </>
  );
}
