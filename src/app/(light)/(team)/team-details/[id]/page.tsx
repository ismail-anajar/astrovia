import TeamDetailsArea from "@/components/team/TeamDetailsArea";
import JsonLd from "@/components/seo/JsonLd";
import { teamData } from "@/data/team-data";
import { pageMetadata } from "@/lib/seo";
import {
    breadcrumbSchema,
    personSchema,
    webPageSchema,
} from "@/lib/schema";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type TeamDetailsPageProps = {
    params: Promise<{ id: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
    return teamData.map((member) => ({ id: String(member.id) }));
}

function getTeamMember(id: string) {
    return teamData.find((member) => String(member.id) === id);
}

export async function generateMetadata({
    params,
}: TeamDetailsPageProps): Promise<Metadata> {
    const { id } = await params;
    const member = getTeamMember(id);

    if (!member) {
        return pageMetadata({
            title: "Team Member Not Found",
            description: "The requested team profile could not be found.",
            path: `/team-details/${id}`,
            noIndex: true,
        });
    }

    const role = member.role.replace("Astrovia Agency", "").trim();

    return pageMetadata({
        title: `${member.name} — ${role || "Team Profile"}`,
        description: member.description,
        path: `/team-details/${member.id}`,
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
    const { id } = await params;
    const member = getTeamMember(id);

    if (!member) {
        notFound();
    }

    const memberPath = `/team-details/${member.id}`;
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
            <TeamDetailsArea id={member.id} />
        </main>
    );
}
