import Link from "next/link";
import { notFound } from "next/navigation";

import PortfolioForm from "@/components/admin/PortfolioForm";
import { getAdminPortfolioProject } from "@/lib/admin-data";

export const metadata = { title: "Edit Project" };

export default async function EditPortfolioProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = await getAdminPortfolioProject(Number.parseInt(id, 10));

  if (!project) notFound();

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>Edit project</h1>
          <p>Changes appear on the home page and /portfolio.</p>
        </div>
        <Link href="/admin/portfolio" className="admin-btn-secondary">
          Back to portfolio
        </Link>
      </div>
      <div className="admin-card">
        <PortfolioForm
          defaultValues={{
            id: project.id,
            title: project.title,
            slug: project.slug,
            subtitle: project.subtitle,
            year: project.year,
            image: project.image,
            imageKey: project.imageKey,
            tags: project.tags,
            filterCategory: project.filterCategory,
            category: project.category,
            homeOrder: project.homeOrder,
            gridOrder: project.gridOrder,
            published: project.published,
          }}
        />
      </div>
    </>
  );
}
