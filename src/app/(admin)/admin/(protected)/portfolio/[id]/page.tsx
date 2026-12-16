import Link from "next/link";
import { notFound } from "next/navigation";

import { ArrowLeftIcon, ExternalLinkIcon, SaveIcon } from "lucide-react";

import PageHeader from "@/components/admin/PageHeader";
import PortfolioForm from "@/components/admin/PortfolioForm";
import { Button } from "@/components/admin/ui/button";
import { Card, CardContent } from "@/components/admin/ui/card";
import {
  getAdminPortfolioProject,
  getAdminServiceOptions,
} from "@/lib/admin-data";
import type { PortfolioProject } from "@/types/portfolio-project-dt";

export const metadata = { title: "Edit Project" };

export default async function EditPortfolioProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [project, serviceOptions] = await Promise.all([
    getAdminPortfolioProject(Number.parseInt(id, 10)),
    getAdminServiceOptions(),
  ]);

  if (!project) notFound();
  const filterOptions = serviceOptions.map((service) => ({
    key: service.slug,
    label: service.title,
  }));
  const detail = (
    project.detailContent &&
    typeof project.detailContent === "object" &&
    !Array.isArray(project.detailContent)
      ? project.detailContent
      : null
  ) as unknown as PortfolioProject | null;

  return (
    <>
      <PageHeader
        title="Edit project"
        description="Changes appear on the project page, home page, and /portfolio."
      >
        <Button
          variant="outline"
          render={<Link href="/admin/portfolio" />}
        >
          <ArrowLeftIcon />
          Back to portfolio
        </Button>
        <Button
          variant="outline"
          render={<Link href={`/portfolio/${project.slug}`} target="_blank" rel="noreferrer" />}
        >
          <ExternalLinkIcon />
          View project
        </Button>
        <Button type="submit" form="portfolio-form">
          <SaveIcon />
          Save project
        </Button>
      </PageHeader>
      <Card>
        <CardContent>
          <PortfolioForm
            filterOptions={filterOptions}
            defaultValues={{
              id: project.id,
              title: project.title,
              slug: project.slug,
              subtitle: project.subtitle,
              image: project.image,
              imageKey: project.imageKey,
              tags: project.tags,
              filterCategory: project.filterCategory,
              category: project.category,
              homeOrder: project.homeOrder,
              gridOrder: project.gridOrder,
              published: project.published,
              detail,
            }}
          />
        </CardContent>
      </Card>
    </>
  );
}
