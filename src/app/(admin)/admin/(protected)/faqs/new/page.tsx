import Link from "next/link";

import { ArrowLeftIcon } from "lucide-react";

import FaqForm from "@/components/admin/FaqForm";
import PageHeader from "@/components/admin/PageHeader";
import { Button } from "@/components/admin/ui/button";
import { Card, CardContent } from "@/components/admin/ui/card";

export const metadata = { title: "New FAQ" };

export default function NewFaqPage() {
  return (
    <>
      <PageHeader
        title="New FAQ"
        description="Write the question and answer exactly as they should appear."
      >
        <Button variant="outline" render={<Link href="/admin/faqs" />}>
          <ArrowLeftIcon />
          Back to FAQs
        </Button>
      </PageHeader>
      <Card>
        <CardContent>
          <FaqForm />
        </CardContent>
      </Card>
    </>
  );
}
