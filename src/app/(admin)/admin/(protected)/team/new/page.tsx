import Link from "next/link";

import { ArrowLeftIcon } from "lucide-react";

import PageHeader from "@/components/admin/PageHeader";
import { Button } from "@/components/admin/ui/button";
import { Card, CardContent } from "@/components/admin/ui/card";
import TeamForm from "@/components/admin/TeamForm";

export const metadata = { title: "New Team Member" };

export default function NewTeamMemberPage() {
  return (
    <>
      <PageHeader
        title="New team member"
        description="Add details, experience, skills, and a WebP portrait."
      >
        <Button variant="outline" render={<Link href="/admin/team" />}>
          <ArrowLeftIcon />
          Back to team
        </Button>
      </PageHeader>
      <Card>
        <CardContent>
          <TeamForm />
        </CardContent>
      </Card>
    </>
  );
}
