import Image from "next/image";
import Link from "next/link";

import { PlusIcon, UsersIcon } from "lucide-react";

import { deleteTeamMember } from "@/app/(admin)/admin/actions/content";
import EmptyState from "@/components/admin/EmptyState";
import { SuccessNotice } from "@/components/admin/FormBits";
import PageHeader from "@/components/admin/PageHeader";
import RowActions from "@/components/admin/RowActions";
import TeamPublishSwitch from "@/components/admin/TeamPublishSwitch";
import { Button } from "@/components/admin/ui/button";
import { Card, CardContent } from "@/components/admin/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/admin/ui/table";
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
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Member</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Sort</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {members.map((member) => (
                  <TableRow key={member.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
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
                          <span className="text-xs text-muted-foreground">
                            {member.slug}
                          </span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {member.role}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {member.sortOrder}
                    </TableCell>
                    <TableCell>
                      <TeamPublishSwitch
                        id={member.id}
                        title={member.name}
                        published={member.published}
                      />
                    </TableCell>
                    <TableCell>
                      <div className="flex justify-end">
                        <RowActions
                          editHref={`/admin/team/${member.id}`}
                          id={member.id}
                          itemLabel={`team member “${member.name}”`}
                          action={deleteTeamMember}
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </>
  );
}
