import ServiceIntroBanner from "@/components/banner/ServiceIntroBanner";
import ServiceGallery from "@/components/gallery/ServiceGallery";
import PageBanner from "@/components/banner/PageBanner";
import ServiceArea from "@/components/service/ServiceArea";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services - Astrovia Agency",
};

const page = () => {
  return (
    <main>
      <ServiceIntroBanner />
      <PageBanner
        src="/assets/img/banner/BMD-Cover-01.jpg.jpeg"
        alt="BMD branded delivery van wrapped in the new identity"
      />
      <ServiceArea />
      <ServiceGallery />
    </main>
  );
};

export default page;
