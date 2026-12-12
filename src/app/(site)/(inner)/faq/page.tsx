import { Metadata } from "next";

import FaqBreadcrumb from "@/components/breadcrumb/FaqBreadcrumb";
import FaqArea from "@/components/faq/FaqArea";
import { getFaqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "FAQ",
};

export default async function FaqPage() {
  const faqs = await getFaqs();

  return (
    <main>
      <FaqBreadcrumb />
      <FaqArea faqs={faqs} />
    </main>
  );
}
