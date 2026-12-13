import Link from "next/link";

import { ArrowLeftIcon, ExternalLinkIcon, SaveIcon } from "lucide-react";

import PageHeader from "@/components/admin/PageHeader";
import ServicesPageForm from "@/components/admin/ServicesPageForm";
import { Button } from "@/components/admin/ui/button";
import { SuccessNotice } from "@/components/admin/FormBits";
import { getAdminServicesPageContent } from "@/lib/admin-data";
import { galleryColumns } from "@/data/gallery-columns-data";

export const metadata = { title: "Edit Services Page" };

export default async function EditServicesPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const [pageContent, params] = await Promise.all([
    getAdminServicesPageContent(),
    searchParams,
  ]);
  const fallbackGalleryImages = galleryColumns.flatMap(
    (column) => column.images,
  );
  const pageDefaults = {
    introTitle:
      pageContent?.introTitle ??
      "We bring ideas to life through design, technology, and content",
    scrollLabel: pageContent?.scrollLabel ?? "scroll to explore",
    bannerImage:
      pageContent?.bannerImage ?? "/assets/img/banner/services-banner.png",
    bannerImageKey: pageContent?.bannerImageKey ?? "",
    bannerAlt:
      pageContent?.bannerAlt ??
      "BMD branded delivery van wrapped in the new identity",
    sectionTitle:
      pageContent?.sectionTitle ??
      "Not just websites. Not just campaigns.\nAt Astrovia, we craft digital journeys\nwith purpose in every pixel.",
    galleryTitle: pageContent?.galleryTitle ?? "Explore\nThe Portfolio",
    galleryLink: pageContent?.galleryLink ?? "/portfolio",
    galleryLinkLabel: pageContent?.galleryLinkLabel ?? "Discover Now",
    galleryImages:
      pageContent && Array.isArray(pageContent.galleryImages)
        ? pageContent.galleryImages.filter(
            (image): image is string => typeof image === "string",
          )
        : fallbackGalleryImages,
  };

  return (
    <>
      <PageHeader
        title="Edit services page"
        description="Control the public /services page content and gallery."
      >
        <Button
          variant="outline"
          nativeButton={false}
          render={<Link href="/admin/services" />}
        >
          <ArrowLeftIcon />
          Back
        </Button>
        <Button
          variant="outline"
          nativeButton={false}
          render={
            <Link href="/services" target="_blank" rel="noreferrer" />
          }
        >
          <ExternalLinkIcon />
          View page
        </Button>
        <Button type="submit" form="services-page-form">
          <SaveIcon />
          Save page
        </Button>
      </PageHeader>

      {params.saved ? <SuccessNotice>Page saved.</SuccessNotice> : null}

      <div className="mt-6">
        <ServicesPageForm defaultValues={pageDefaults} />
      </div>
    </>
  );
}
