import Link from "next/link";

import {
  ArrowRightIcon,
  BriefcaseBusinessIcon,
  CircleHelpIcon,
  HomeIcon,
  ImagesIcon,
  InboxIcon,
  InfoIcon,
  PlusIcon,
  Share2Icon,
  UsersIcon,
} from "lucide-react";

import InquiriesChart from "@/components/admin/InquiriesChart";
import EmptyState from "@/components/admin/EmptyState";
import PageHeader from "@/components/admin/PageHeader";
import { InquiryStatusBadge } from "@/components/admin/StatusBadge";
import { Badge } from "@/components/admin/ui/badge";
import { Button } from "@/components/admin/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/admin/ui/card";
import { Progress } from "@/components/admin/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/admin/ui/table";
import { getAdminCounts, getAdminInquiries } from "@/lib/admin-data";

export const metadata = { title: "Dashboard" };

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
});

function buildChartData(inquiries: { createdAt: Date }[]) {
  const days = Array.from({ length: 14 }, (_, index) => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() - (13 - index));

    return {
      time: date.getTime(),
      date: dateFormatter.format(date),
      count: 0,
    };
  });

  const buckets = new Map(days.map((day) => [day.time, day]));

  for (const inquiry of inquiries) {
    const created = new Date(inquiry.createdAt);
    created.setHours(0, 0, 0, 0);

    const bucket = buckets.get(created.getTime());
    if (bucket) bucket.count += 1;
  }

  return days.map(({ date, count }) => ({ date, count }));
}

export default async function AdminDashboardPage() {
  const [counts, inquiries] = await Promise.all([
    getAdminCounts(),
    getAdminInquiries(),
  ]);

  const recent = inquiries.slice(0, 5);
  const chartData = buildChartData(inquiries);
  const newShare =
    counts.inquiries > 0
      ? Math.round((counts.newInquiries / counts.inquiries) * 100)
      : 0;

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Everything published on astrovia.agency is managed here."
      >
        <Button render={<Link href="/admin/portfolio/new" />}>
          <PlusIcon />
          Add project
        </Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Services",
            value: counts.services,
            hint: "Manage services",
            href: "/admin/services",
            icon: BriefcaseBusinessIcon,
          },
          {
            label: "Team",
            value: counts.team,
            hint: "Manage team",
            href: "/admin/team",
            icon: UsersIcon,
          },
          {
            label: "Projects",
            value: counts.portfolio,
            hint: "Manage portfolio",
            href: "/admin/portfolio",
            icon: ImagesIcon,
          },
          {
            label: "FAQs",
            value: counts.faqs,
            hint: "Manage FAQs",
            href: "/admin/faqs",
            icon: CircleHelpIcon,
          },
        ].map((stat) => (
          <Card key={stat.href} size="sm">
            <CardContent className="flex items-start justify-between gap-4">
              <div className="grid gap-1">
                <span className="text-sm text-muted-foreground">
                  {stat.label}
                </span>
                <span className="font-heading text-3xl font-semibold tabular-nums">
                  {stat.value}
                </span>
                <Link
                  href={stat.href}
                  className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {stat.hint}
                  <ArrowRightIcon className="size-3" />
                </Link>
              </div>
              <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <stat.icon className="size-4" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Inquiry activity</CardTitle>
            <CardDescription>
              Contact and team form submissions over the last 14 days.
            </CardDescription>
            <CardAction>
              <Badge variant="outline">{counts.inquiries} total</Badge>
            </CardAction>
          </CardHeader>
          <CardContent>
            <InquiriesChart data={chartData} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Inbox</CardTitle>
            <CardDescription>New inquiries waiting for a reply.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-5">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="font-heading text-4xl font-semibold tabular-nums">
                  {counts.newInquiries}
                </p>
                <p className="text-sm text-muted-foreground">
                  of {counts.inquiries} inquiries
                </p>
              </div>
              <Badge variant={counts.newInquiries > 0 ? "default" : "secondary"}>
                {newShare}% new
              </Badge>
            </div>
            <Progress value={newShare} />
            <p className="text-sm text-muted-foreground">
              Mark inquiries as read or archived after your team replies.
            </p>
            <Button
              className="w-full"
              render={<Link href="/admin/inquiries" />}
            >
              <InboxIcon />
              Open inbox
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent inquiries</CardTitle>
            <CardDescription>
              The latest messages from the public site.
            </CardDescription>
            <CardAction>
              <Button
                variant="ghost"
                size="sm"
                render={<Link href="/admin/inquiries" />}
              >
                View all
                <ArrowRightIcon />
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent>
            {recent.length === 0 ? (
              <EmptyState
                icon={InboxIcon}
                title="No inquiries yet"
                description="New contact and team form submissions will appear here."
              />
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Budget</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Received</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recent.map((inquiry) => (
                    <TableRow key={inquiry.id}>
                      <TableCell className="font-medium">
                        <Link
                          href={`/admin/inquiries/${inquiry.id}`}
                          className="hover:underline"
                        >
                          {inquiry.name}
                        </Link>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {inquiry.email}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {inquiry.budget}
                      </TableCell>
                      <TableCell>
                        <InquiryStatusBadge status={inquiry.status} />
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {dateFormatter.format(inquiry.createdAt)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick actions</CardTitle>
            <CardDescription>Jump straight into the CMS.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-2">
            <Button
              variant="outline"
              className="justify-start"
              render={<Link href="/admin/home-page" />}
            >
              <HomeIcon />
              Edit home page
            </Button>
            <Button
              variant="outline"
              className="justify-start"
              render={<Link href="/admin/about-page" />}
            >
              <InfoIcon />
              Edit about page
            </Button>
            <Button
              variant="outline"
              className="justify-start"
              render={<Link href="/admin/footer" />}
            >
              <Share2Icon />
              Edit footer &amp; social
            </Button>
            <Button
              variant="outline"
              className="justify-start"
              render={<Link href="/admin/services/new" />}
            >
              <BriefcaseBusinessIcon />
              Add a service
            </Button>
            <Button
              variant="outline"
              className="justify-start"
              render={<Link href="/admin/team/new" />}
            >
              <UsersIcon />
              Add a team member
            </Button>
            <Button
              variant="outline"
              className="justify-start"
              render={<Link href="/admin/portfolio/new" />}
            >
              <ImagesIcon />
              Add a project
            </Button>
            <Button
              variant="outline"
              className="justify-start"
              render={<Link href="/admin/faqs/new" />}
            >
              <CircleHelpIcon />
              Add an FAQ
            </Button>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
