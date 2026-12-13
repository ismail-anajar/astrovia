import type { PublicTeamMember } from "@/types/content";
import Image from "next/image";
import Link from "next/link";
import {
    TeamArrowLeftIcon,
    TeamArrowUpRightIcon,
    TeamBriefcaseIcon,
} from "@/svg/TeamProfileIcons";

interface TeamDetailsAreaProps {
    member: PublicTeamMember;
    members: PublicTeamMember[];
    nextMember: PublicTeamMember | null;
}

const TeamDetailsArea = ({ member, members, nextMember }: TeamDetailsAreaProps) => {
    const teamInfo = member;
    const memberIndex = members.findIndex((team) => team.slug === member.slug);

    const detailValue = (label: string) =>
        teamInfo.details.find((detail) => detail.label === label)?.value;
    const location = detailValue("Location");
    const qualification = detailValue("Qualification");
    const indexLabel = String(memberIndex + 1).padStart(2, "0");
    const totalLabel = String(members.length).padStart(2, "0");

    return (
        <section className="tp-team-profile tp-team-details-ptb pb-110">
            <div className="container container-1230">
                <div className="tp-team-profile-topbar tp_fade_anim" data-delay=".05">
                    <Link className="tp-team-profile-back" href="/team">
                        <TeamArrowLeftIcon />
                        <span>Back to team</span>
                    </Link>
                    <span className="tp-team-profile-index">
                        <span className="tp-team-profile-index-dot" />
                        Profile {indexLabel} <span>/ {totalLabel}</span>
                    </span>
                </div>

                <div className="row align-items-center gy-5">
                    <div className="col-lg-5">
                        <div
                            className="tp-team-profile-media tp_fade_anim"
                            data-fade-from="left"
                            data-delay=".1"
                        >
                            <div className="tp-team-profile-thumb">
                                <Image
                                    src={teamInfo.image}
                                    alt={`${teamInfo.name}, ${teamInfo.role} at Astrovia Agency`}
                                    width={845}
                                    height={862}
                                    priority
                                />
                            </div>
                            <span className="tp-team-profile-role-badge">
                                <TeamBriefcaseIcon />
                                {teamInfo.role}
                            </span>
                        </div>
                    </div>

                    <div className="col-lg-6 offset-lg-1">
                        <div className="tp-team-profile-content">
                            <span
                                className="tp-team-profile-eyebrow tp_fade_anim"
                                data-delay=".15"
                            >
                                Team member
                            </span>
                            <h1
                                className="tp-team-profile-name tp_fade_anim"
                                data-delay=".2"
                            >
                                {teamInfo.name}
                            </h1>
                            <p
                                className="tp-team-profile-role tp_fade_anim"
                                data-delay=".25"
                            >
                                {teamInfo.role}
                            </p>
                            <p
                                className="tp-team-profile-description tp_fade_anim"
                                data-delay=".3"
                            >
                                {teamInfo.description}
                            </p>
                            <dl className="tp-team-profile-facts tp_fade_anim" data-delay=".32">
                                {location ? (
                                    <div className="tp-team-profile-fact">
                                        <dt>Based in</dt>
                                        <dd>{location}</dd>
                                    </div>
                                ) : null}
                                {qualification ? (
                                    <div className="tp-team-profile-fact">
                                        <dt>Education</dt>
                                        <dd>{qualification}</dd>
                                    </div>
                                ) : null}
                            </dl>
                            <div
                                className="tp-team-profile-actions tp_fade_anim"
                                data-delay=".35"
                            >
                                <Link
                                    className="tp-team-profile-cta"
                                    href="/contact"
                                >
                                    <span>Discuss your project</span>
                                    <TeamArrowUpRightIcon />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                    <div className="tp-team-profile-contact tp_fade_anim">
                        <div className="tp-team-profile-contact-copy">
                            <span className="tp-team-profile-section-kicker">
                                Start a conversation
                            </span>
                            <h2>
                                Have a project in mind?
                                <span> Let&apos;s make it matter.</span>
                            </h2>
                        </div>
                        <Link
                            className="tp-team-profile-contact-cta"
                            href="/contact"
                        >
                            <span>Contact Astrovia Agency</span>
                            <TeamArrowUpRightIcon />
                        </Link>
                    </div>

                {nextMember ? (
                <div className="tp-team-profile-next-wrap tp_fade_anim">
                    <Link
                        className="tp-team-profile-next"
                        href={`/team-details/${nextMember.slug}`}
                    >
                        <span>
                            <span className="tp-team-profile-next-label">
                                Next profile
                            </span>
                            <span className="tp-team-profile-next-name">
                                {nextMember.name}
                            </span>
                            <span className="tp-team-profile-next-role">
                                {nextMember.role}
                            </span>
                        </span>
                        <span className="tp-team-profile-next-arrow">
                            <TeamArrowUpRightIcon />
                        </span>
                    </Link>
                </div>
                ) : null}
            </div>
        </section>
    );
};

export default TeamDetailsArea;
