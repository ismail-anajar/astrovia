import ServiceIntroBanner from "@/components/banner/ServiceIntroBanner";
import ServiceGallery from "@/components/gallery/ServiceGallery";
import PageBanner from "@/components/banner/PageBanner";
import ServiceArea from "@/components/service/ServiceArea";
import JsonLd from "@/components/seo/JsonLd";
import PageAnimations from "@/components/shared/animation/PageAnimations";
import { getServiceList, getServicesPageContent } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, itemListSchema, webPageSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "Branding, Web Design, Video & AI Services",
  description:
    "Explore Astrovia Agency's branding, UI/UX design, web development, social media, video editing, and AI solutions for ambitious brands.",
  path: "/services",
  keywords: [
    "branding services",
    "UI UX design services",
    "web development services",
    "social media services",
    "video editing services",
    "motion graphics",
    "AI solutions",
    "creative agency services",
  ],
});

const page = async () => {
  const [services, pageContent] = await Promise.all([
    getServiceList(),
    getServicesPageContent(),
  ]);
  const structuredData = [
    webPageSchema({
      type: "CollectionPage",
      name: "Astrovia Agency services",
      description:
        "Branding, UI/UX design, development, social media, video editing, and AI solutions from Astrovia Agency.",
      path: "/services",
    }),
    itemListSchema(
      "Creative and digital services",
      "/services",
      services.map((service) => ({
        name: service.title,
        path: `/services/${service.slug}`,
        description: service.description,
        type: "Service",
        image: service.image ?? undefined,
      })),
    ),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ]),
  ];

  return (
    <main>
      <JsonLd data={structuredData} />
      <ServiceIntroBanner
        title={pageContent.introTitle}
        scrollLabel={pageContent.scrollLabel}
      />
      <PageBanner
        src={pageContent.bannerImage}
        alt={pageContent.bannerAlt}
      />
      <ServiceArea
        services={services}
        sectionTitle={pageContent.sectionTitle}
      />
      <ServiceGallery
        title={pageContent.galleryTitle}
        link={pageContent.galleryLink}
        linkLabel={pageContent.galleryLinkLabel}
        images={pageContent.galleryImages}
      />
      <PageAnimations />
    </main>
  );
};

export default page;
