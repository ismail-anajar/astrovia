import Image from "@/components/shared/AppImage";
import Link from "next/link";

import { ExternalLinkIcon, ImagesIcon, PlusIcon } from "lucide-react";

import { deletePortfolioProject } from "@/app/(admin)/admin/actions/content";
import EmptyState from "@/components/admin/EmptyState";
import { SuccessNotice } from "@/components/admin/FormBits";
import PageHeader from "@/components/admin/PageHeader";
import RowActions from "@/components/admin/RowActions";
import PortfolioPublishSwitch from "@/components/admin/PortfolioPublishSwitch";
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
import { getAdminPortfolioProjects } from "@/lib/admin-data";

export const metadata = { title: "Portfolio" };

export default async function AdminPortfolioPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; deleted?: string }>;
}) {
  const [projects, params] = await Promise.all([
    getAdminPortfolioProjects(),
    searchParams,
  ]);

  return (
    <>
      <PageHeader
        title="Portfolio"
        description="Home order controls the four home projects; grid order controls /portfolio."
      >
        <Button render={<Link href="/admin/portfolio/new" />}>
          <PlusIcon />
          Add project
        </Button>
      </PageHeader>

      {params.saved ? <SuccessNotice>Project saved.</SuccessNotice> : null}
      {params.deleted ? (
        <SuccessNotice>Project deleted.</SuccessNotice>
      ) : null}

      <Card>
        <CardContent>
          {projects.length === 0 ? (
            <EmptyState
              icon={ImagesIcon}
              title="No projects yet"
              description="Add your first case study to the portfolio."
              action={
                <Button
                  variant="outline"
                  render={<Link href="/admin/portfolio/new" />}
                >
                  <PlusIcon />
                  Add project
                </Button>
              }
            />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Project</TableHead>
                  <TableHead>Home</TableHead>
                  <TableHead>Grid</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {projects.map((project) => (
                  <TableRow key={project.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Image
                          className="h-11 w-14 rounded-lg object-cover ring-1 ring-foreground/5"
                          src={project.image}
                          alt=""
                          width={56}
                          height={44}
                          unoptimized
                        />
                        <div className="grid gap-0.5">
                          <Link
                            href={`/admin/portfolio/${project.id}`}
                            className="font-medium hover:underline"
                          >
                            {project.title}
                          </Link>
                          <span className="text-xs text-muted-foreground">
                            {project.slug}
                          </span>
                          <Link
                            href={`/portfolio/${project.slug}`}
                            target="_blank"
                            rel="noreferrer"
                            className="flex w-fit items-center gap-1 text-xs text-primary hover:underline"
                          >
                            View public page
                            <ExternalLinkIcon className="size-3" />
                          </Link>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {project.homeOrder ?? "—"}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {project.gridOrder ?? "—"}
                    </TableCell>
                    <TableCell>
                      <PortfolioPublishSwitch
                        id={project.id}
                        title={project.title}
                        published={project.published}
                      />
                    </TableCell>
                    <TableCell>
                      <div className="flex justify-end">
                        <RowActions
                          editHref={`/admin/portfolio/${project.id}`}
                          id={project.id}
                          itemLabel={`project “${project.title}”`}
                          action={deletePortfolioProject}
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
