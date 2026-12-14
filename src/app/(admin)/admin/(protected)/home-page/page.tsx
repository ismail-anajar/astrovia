import Link from "next/link";

import { ExternalLinkIcon } from "lucide-react";

import PageHeader from "@/components/admin/PageHeader";
import HomePageForm from "@/components/admin/HomePageForm";
import { Button } from "@/components/admin/ui/button";
import { SuccessNotice } from "@/components/admin/FormBits";
import { getAdminHomePageContent } from "@/lib/admin-data";
import { defaultHomePageContent } from "@/data/home-page-data";

export const metadata = { title: "Edit Home Page" };

export default async function EditHomePage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const [content, params] = await Promise.all([
    getAdminHomePageContent(),
    searchParams,
  ]);

  return (
    <>
      <PageHeader
        title="Edit home page"
        description="Control the hero, about section, and section headings on the public home page."
      >
        <Button
          variant="outline"
          nativeButton={false}
          render={<Link href="/" target="_blank" rel="noreferrer" />}
        >
          <ExternalLinkIcon />
          View page
        </Button>
      </PageHeader>

      {params.saved ? <SuccessNotice>Home page saved.</SuccessNotice> : null}

      <div className="mt-6">
        <HomePageForm defaultValues={content ?? defaultHomePageContent} />
      </div>
    </>
  );
}
