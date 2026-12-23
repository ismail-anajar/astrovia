import Link from "next/link";

import { ExternalLinkIcon } from "lucide-react";

import PageHeader from "@/components/admin/PageHeader";
import AboutPageForm from "@/components/admin/AboutPageForm";
import { Button } from "@/components/admin/ui/button";
import { SuccessNotice } from "@/components/admin/FormBits";
import { getAdminAboutPageContent } from "@/lib/admin-data";
import { defaultAboutPageContent } from "@/data/about-page-data";

export const metadata = { title: "Edit About Page" };

export default async function EditAboutPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const [content, params] = await Promise.all([
    getAdminAboutPageContent(),
    searchParams,
  ]);

  return (
    <>
      <PageHeader
        title="Edit about page"
        description="Control the hero, project strip, approach, team, and history sections on the public about page."
      >
        <Button
          variant="outline"
          nativeButton={false}
          render={<Link href="/about-us" target="_blank" rel="noreferrer" />}
        >
          <ExternalLinkIcon />
          View page
        </Button>
      </PageHeader>

      {params.saved ? <SuccessNotice>About page saved.</SuccessNotice> : null}

      <div className="mt-6">
        <AboutPageForm
          defaultValues={content ?? defaultAboutPageContent}
        />
      </div>
    </>
  );
}
