import type { ServiceDetailContent } from "@/types/service-detail-dt";

export type ServiceDetailStatus = {
  hero: boolean;
  banner: boolean;
  process: boolean;
  offerings: boolean;
  faq: boolean;
  closing: boolean;
  seo: boolean;
};

/** Whether a detail page section has enough content to be worth showing. */
export function getServiceDetailStatus(
  content: ServiceDetailContent,
): ServiceDetailStatus {
  return {
    hero: Boolean(content.hero.title.trim() || content.hero.intro.trim()),
    banner: Boolean(content.banner.src.trim()),
    process: content.process.steps.length > 0,
    offerings: content.offerings.items.length > 0,
    faq: content.faq.items.length > 0,
    closing: Boolean(content.message.image.src.trim()),
    seo: Boolean(
      content.metaTitle.trim() ||
        content.metaDescription.trim() ||
        content.keywords.length > 0,
    ),
  };
}

export type ServiceProgressItem = {
  key: string;
  label: string;
  complete: boolean;
};

export function getServiceProgress(input: {
  title: string;
  description: string;
  hasCover: boolean;
  detail: ServiceDetailContent;
}) {
  const detailStatus = getServiceDetailStatus(input.detail);

  const items: ServiceProgressItem[] = [
    {
      key: "basics",
      label: "Title and description",
      complete: Boolean(input.title.trim() && input.description.trim()),
    },
    {
      key: "cover",
      label: "Cover image",
      complete: input.hasCover,
    },
    {
      key: "hero",
      label: "Hero section",
      complete: detailStatus.hero,
    },
    {
      key: "process",
      label: "Process steps",
      complete: detailStatus.process,
    },
    {
      key: "offerings",
      label: "Offerings",
      complete: detailStatus.offerings,
    },
    {
      key: "faq",
      label: "FAQ",
      complete: detailStatus.faq,
    },
    {
      key: "seo",
      label: "Search details",
      complete: detailStatus.seo,
    },
  ];

  const completed = items.filter((item) => item.complete).length;
  const total = items.length;

  return {
    items,
    completed,
    total,
    percent: Math.round((completed / total) * 100),
  };
}
