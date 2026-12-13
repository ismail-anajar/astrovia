import TeamDetailsArea from "@/components/team/TeamDetailsArea";
import JsonLd from "@/components/seo/JsonLd";
import { getTeamMemberBySlug, getTeamMembers } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import {
    breadcrumbSchema,
    personSchema,
    webPageSchema,
} from "@/lib/schema";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type TeamDetailsPageProps = {
    params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
    return [];
}

export async function generateMetadata({
    params,
}: TeamDetailsPageProps): Promise<Metadata> {
    const { slug } = await params;
    const member = await getTeamMemberBySlug(slug);

    if (!member) {
        return pageMetadata({
            title: "Team Member Not Found",
            description: "The requested team profile could not be found.",
            path: `/team-details/${slug}`,
            noIndex: true,
        });
    }

    const role = member.role.replace("Astrovia Agency", "").trim();

    return pageMetadata({
        title: `${member.name} — ${role || "Team Profile"}`,
        description: member.description,
        path: `/team-details/${member.slug}`,
        keywords: [
            member.name,
            member.role,
            ...member.skills.map((skill) => skill.title),
            "Astrovia Agency team",
        ],
        image: member.image,
        imageAlt: `${member.name}, ${member.role} at Astrovia Agency`,
        type: "profile",
    });
}

export default async function TeamDetails({ params }: TeamDetailsPageProps) {
    const { slug } = await params;
    const member = await getTeamMemberBySlug(slug);

    if (!member) {
        notFound();
    }

    const memberPath = `/team-details/${member.slug}`;
    const members = await getTeamMembers();
    const memberIndex = members.findIndex((item) => item.slug === member.slug);
    const nextMember =
        members.length > 1
            ? members[(memberIndex + 1) % members.length]
            : null;
    const structuredData = [
        webPageSchema({
            type: "ProfilePage",
            name: `${member.name} — ${member.role}`,
            description: member.description,
            path: memberPath,
            image: member.image,
        }),
        personSchema(member),
        breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Team", path: "/team" },
            { name: member.name, path: memberPath },
        ]),
    ];

    return (
        <main>
            <JsonLd data={structuredData} />
            <TeamDetailsArea member={member} members={members} nextMember={nextMember} />
        </main>
    );
}
