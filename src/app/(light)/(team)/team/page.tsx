import TeamIntro from "@/components/team/TeamIntro";
import TeamArea from "@/components/team/TeamArea";
import JsonLd from "@/components/seo/JsonLd";
import PageAnimations from "@/components/shared/animation/PageAnimations";
import { getTeamMembers } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, itemListSchema, webPageSchema } from "@/lib/schema";

export const metadata = pageMetadata({
    title: "Our Team",
    description:
        "Meet the designers, strategists, and developers behind Astrovia Agency's branding, web, and AI projects.",
    path: "/team",
    keywords: [
        "Astrovia Agency team",
        "creative agency team",
        "brand designers",
        "web developers",
        "AI specialists",
    ],
});

const buildStructuredData = (members: Awaited<ReturnType<typeof getTeamMembers>>) => [
    webPageSchema({
        type: "CollectionPage",
        name: "Astrovia Agency team",
        description:
            "The designers, strategists, and developers behind Astrovia Agency.",
        path: "/team",
    }),
    itemListSchema(
        "Astrovia Agency team members",
        "/team",
        members.map((member) => ({
            name: member.name,
            path: `/team-details/${member.slug}`,
            description: `${member.role} at Astrovia Agency`,
            type: "Person",
            image: member.image,
        }))
    ),
    breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Team", path: "/team" },
    ]),
];

const page = async () => {
    const members = await getTeamMembers();
    const structuredData = buildStructuredData(members);
    return (
        <main>
            <JsonLd data={structuredData} />
            <TeamIntro />
            <TeamArea members={members} />
            <PageAnimations />
        </main>
    );
};

export default page;
