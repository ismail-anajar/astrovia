import { Metadata } from "next";

import ServiceIntroBanner from "@/components/banner/ServiceIntroBanner";
import PageBanner from "@/components/banner/PageBanner";
import ServiceGallery from "@/components/gallery/ServiceGallery";
import ServiceArea from "@/components/service/ServiceArea";
import { getServices } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
};

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <main>
      <ServiceIntroBanner />
      <PageBanner />
      <ServiceArea services={services} />
      <ServiceGallery />
    </main>
  );
}
