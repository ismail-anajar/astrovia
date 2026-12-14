import Link from "next/link";

import { ExternalLinkIcon } from "lucide-react";

import PageHeader from "@/components/admin/PageHeader";
import SiteSettingsForm from "@/components/admin/SiteSettingsForm";
import { Button } from "@/components/admin/ui/button";
import { SuccessNotice } from "@/components/admin/FormBits";
import { getAdminSiteSettings } from "@/lib/admin-data";
import { defaultSiteSettings } from "@/data/site-settings-data";

export const metadata = { title: "Edit Footer & Social" };

export default async function EditSiteSettings({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const [settings, params] = await Promise.all([
    getAdminSiteSettings(),
    searchParams,
  ]);

  return (
    <>
      <PageHeader
        title="Edit footer & social"
        description="Manage the footer contact details, quick links, legal links, and social profiles shown across the site."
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

      {params.saved ? (
        <SuccessNotice>Footer and social links saved.</SuccessNotice>
      ) : null}

      <div className="mt-6">
        <SiteSettingsForm defaultValues={settings ?? defaultSiteSettings} />
      </div>
    </>
  );
}
