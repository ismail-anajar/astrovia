import Image from "@/components/shared/AppImage";
import Link from "next/link";

import { PlusIcon, UsersIcon } from "lucide-react";

import {
  deleteTeamMember,
  reorderTeamMembers,
} from "@/app/(admin)/admin/actions/content";
import EmptyState from "@/components/admin/EmptyState";
import { SuccessNotice } from "@/components/admin/FormBits";
import PageHeader from "@/components/admin/PageHeader";
import RowActions from "@/components/admin/RowActions";
import SortableAdminTable from "@/components/admin/SortableAdminTable";
import TeamPublishSwitch from "@/components/admin/TeamPublishSwitch";
import { Button } from "@/components/admin/ui/button";
import { Card, CardContent } from "@/components/admin/ui/card";
import { getAdminTeamMembers } from "@/lib/admin-data";

export const metadata = { title: "Team" };

export default async function AdminTeamPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; deleted?: string }>;
}) {
  const [members, params] = await Promise.all([
    getAdminTeamMembers(),
    searchParams,
  ]);

  return (
    <>
      <PageHeader
        title="Team"
        description="Team cards and detail pages are generated from these rows."
      >
        <Button render={<Link href="/admin/team/new" />}>
          <PlusIcon />
          Add team member
        </Button>
      </PageHeader>

      {params.saved ? (
        <SuccessNotice>Team member saved.</SuccessNotice>
      ) : null}
      {params.deleted ? (
        <SuccessNotice>Team member deleted.</SuccessNotice>
      ) : null}

      <Card>
        <CardContent>
          {members.length === 0 ? (
            <EmptyState
              icon={UsersIcon}
              title="No team members yet"
              description="Add your first profile to build the team page."
              action={
                <Button
                  variant="outline"
                  render={<Link href="/admin/team/new" />}
                >
                  <PlusIcon />
                  Add team member
                </Button>
              }
            />
          ) : (
            <SortableAdminTable
              headers={["Member", "Role", "Sort", "Status", "Actions"]}
              itemNoun="team member"
              onSaveOrder={reorderTeamMembers}
              rows={members.map((member) => ({
                id: member.id,
                label: member.name,
                cells: [
                  <div key="member" className="flex items-center gap-3">
                    <Image
                      className="size-11 rounded-full object-cover ring-1 ring-foreground/5"
                      src={member.image}
                      alt=""
                      width={44}
                      height={44}
                      unoptimized
                    />
                    <div className="grid gap-0.5">
                      <Link
                        href={`/admin/team/${member.id}`}
                        className="font-medium hover:underline"
                      >
                        {member.name}
                      </Link>
                    </div>
                  </div>,
                  <span key="role" className="text-muted-foreground">
                    {member.role}
                  </span>,
                  <span
                    key="sort"
                    className="text-muted-foreground tabular-nums"
                  >
                    {member.sortOrder}
                  </span>,
                  <TeamPublishSwitch
                    key="status"
                    id={member.id}
                    title={member.name}
                    published={member.published}
                  />,
                  <div key="actions" className="flex justify-end">
                    <RowActions
                      editHref={`/admin/team/${member.id}`}
                      id={member.id}
                      itemLabel={`team member “${member.name}”`}
                      action={deleteTeamMember}
                    />
                  </div>,
                ],
              }))}
            />
          )}
        </CardContent>
      </Card>
    </>
  );
}
