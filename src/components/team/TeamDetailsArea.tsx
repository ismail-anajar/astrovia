import { teamData } from "@/data/team-data";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
    TeamArrowLeftIcon,
    TeamArrowUpRightIcon,
    TeamBriefcaseIcon,
    TeamChartIcon,
    TeamCodeIcon,
    TeamCompassIcon,
    TeamGridIcon,
    TeamLayersIcon,
    TeamPenIcon,
    TeamPlugIcon,
    TeamScaleIcon,
    TeamServerIcon,
    TeamShieldIcon,
    TeamSparkIcon,
    TeamTrendIcon,
    TeamUsersIcon,
} from "@/svg/TeamProfileIcons";

const capabilityRules: Array<{ pattern: RegExp; icon: ReactNode }> = [
    { pattern: /front[- ]?end|react|next\.js/i, icon: <TeamCodeIcon /> },
    { pattern: /full[- ]?stack|application/i, icon: <TeamLayersIcon /> },
    { pattern: /back[- ]?end|node|nestjs/i, icon: <TeamServerIcon /> },
    { pattern: /api/i, icon: <TeamPlugIcon /> },
    { pattern: /ux|ui|design/i, icon: <TeamPenIcon /> },
    { pattern: /coordinat|team/i, icon: <TeamUsersIcon /> },
    { pattern: /financ|forecast|econom|budget|account/i, icon: <TeamChartIcon /> },
    { pattern: /legal|law|contract/i, icon: <TeamScaleIcon /> },
    { pattern: /complian|risk/i, icon: <TeamShieldIcon /> },
    { pattern: /growth|business/i, icon: <TeamTrendIcon /> },
    { pattern: /leader|strateg/i, icon: <TeamCompassIcon /> },
    { pattern: /planning/i, icon: <TeamGridIcon /> },
    { pattern: /develop/i, icon: <TeamCodeIcon /> },
];

const capabilityNotes: Record<string, string> = {
    "frontend development":
        "Accessible, responsive interfaces built with React and Next.js — from design system to production.",
    "full-stack applications":
        "End-to-end product delivery: data models, business logic, dashboards, and the interface on top.",
    "backend & api integration":
        "Reliable Node.js and NestJS services that connect products, data, and third-party tools.",
    "ux design":
        "Clear user flows, wireframes, and interface patterns that make products easy to use.",
    "api development":
        "Well-structured endpoints with authentication, validation, and dependable documentation.",
    "financial analysis":
        "Reporting and analysis that turn complex numbers into clear, decision-ready insights.",
    "budget planning":
        "Realistic budgets and resource plans that protect both scope and quality.",
    "corporate law":
        "Contracts, governance, and day-to-day legal review handled with precision.",
    compliance:
        "Policies and checks that keep every project aligned with regulation and best practice.",
    leadership:
        "Clear direction, confident decisions, and a team culture built around ownership.",
    "business strategy":
        "Market-aware plans that turn ambition into a focused, practical roadmap.",
    "team coordination":
        "Keeping people, timelines, and deliverables aligned so work moves smoothly.",
    "project planning":
        "Structured milestones and schedules that keep delivery predictable.",
    forecasting:
        "Forward-looking models that keep costs and timelines under control.",
    "risk analysis":
        "Early risk mapping with practical mitigation before issues become costly.",
    "international law":
        "Cross-border legal guidance for contracts, partnerships, and expansion.",
    "contract review":
        "Careful contract analysis that protects the agency and its clients.",
    "company growth":
        "Partnerships and growth strategies with measurable, sustainable outcomes.",
    "strategic planning":
        "Long-range planning that connects daily work to the bigger picture.",
};

const getCapability = (label: string) => ({
    icon:
        capabilityRules.find(({ pattern }) => pattern.test(label))?.icon ?? (
            <TeamSparkIcon />
        ),
    note:
        capabilityNotes[label.toLowerCase()] ??
        "Hands-on expertise applied across client projects from start to finish.",
});

interface TeamDetailsAreaProps {
    slug: string;
}

const TeamDetailsArea = ({ slug }: TeamDetailsAreaProps) => {
    const memberIndex = teamData.findIndex((team) => team.slug === slug);
    const teamInfo = teamData[memberIndex];

    if (!teamInfo) return null;

    const firstName = teamInfo.name.split(" ")[0];
    const nextMember = teamData[(memberIndex + 1) % teamData.length];
    const strengths = teamInfo.expertise?.length
        ? teamInfo.expertise
        : teamInfo.skills.map((skill) => skill.title);
    const detailValue = (label: string) =>
        teamInfo.details.find((detail) => detail.label === label)?.value;
    const location = detailValue("Location");
    const qualification = detailValue("Qualification");
    const experience = detailValue("Experience");
    const indexLabel = String(memberIndex + 1).padStart(2, "0");
    const totalLabel = String(teamData.length).padStart(2, "0");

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
                                {experience ? (
                                    <div className="tp-team-profile-fact">
                                        <dt>Experience</dt>
                                        <dd>{experience}</dd>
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

                {strengths.length ? (
                    <div className="tp-team-profile-capabilities tp_fade_anim">
                        <div className="tp-team-profile-section-head">
                            <div className="tp-team-profile-section-intro">
                                <span className="tp-team-profile-section-kicker">
                                    What I do
                                </span>
                                <h2 className="tp-team-profile-section-title">
                                    Capabilities
                                </h2>
                            </div>
                            <p className="tp-team-profile-section-text">
                                The skills {firstName} brings to every client
                                project, from first brief to final delivery.
                            </p>
                        </div>

                        <ul className="tp-team-profile-capability-list">
                            {strengths.map((strength, index) => {
                                const capability = getCapability(strength);

                                return (
                                    <li
                                        className="tp-team-profile-capability"
                                        key={strength}
                                    >
                                        <span className="tp-team-profile-capability-num">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>
                                        <span className="tp-team-profile-capability-icon">
                                            {capability.icon}
                                        </span>
                                        <div className="tp-team-profile-capability-content">
                                            <h3 className="tp-team-profile-capability-title">
                                                {strength}
                                            </h3>
                                            <p className="tp-team-profile-capability-text">
                                                {capability.note}
                                            </p>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                ) : null}

                    {(teamInfo.experience.length || teamInfo.skills.length) ? (
                        <div className="tp-team-profile-story tp_fade_anim">
                            {teamInfo.experience.length ? (
                                <div className="tp-team-profile-experience">
                                    <div className="tp-team-profile-story-head">
                                        <span className="tp-team-profile-section-kicker">
                                            Career path
                                        </span>
                                        <h2 className="tp-team-profile-section-title">
                                            Experience
                                        </h2>
                                    </div>
                                    <ol className="tp-team-profile-timeline">
                                        {teamInfo.experience.map((item, index) => (
                                            <li
                                                className="tp-team-profile-timeline-item"
                                                key={`${item}-${index}`}
                                            >
                                                <span className="tp-team-profile-timeline-marker">
                                                    {String(index + 1).padStart(2, "0")}
                                                </span>
                                                <p>{item}</p>
                                            </li>
                                        ))}
                                    </ol>
                                </div>
                            ) : null}

                            {teamInfo.skills.length ? (
                                <div className="tp-team-profile-skills">
                                    <div className="tp-team-profile-story-head">
                                        <span className="tp-team-profile-section-kicker">
                                            Mastery
                                        </span>
                                        <h2 className="tp-team-profile-section-title">
                                            Core skills
                                        </h2>
                                    </div>
                                    <div className="tp-team-profile-skill-list">
                                        {teamInfo.skills.map((skill) => (
                                            <div
                                                className="tp-team-profile-skill"
                                                key={skill.title}
                                            >
                                                <div className="tp-team-profile-skill-head">
                                                    <span>{skill.title}</span>
                                                    <span>{skill.value}%</span>
                                                </div>
                                                <div
                                                    className="tp-team-profile-skill-track"
                                                    role="progressbar"
                                                    aria-label={skill.title}
                                                    aria-valuemin={0}
                                                    aria-valuemax={100}
                                                    aria-valuenow={skill.value}
                                                >
                                                    <span
                                                        style={{ width: `${skill.value}%` }}
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ) : null}
                        </div>
                    ) : null}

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
            </div>
        </section>
    );
};

export default TeamDetailsArea;
