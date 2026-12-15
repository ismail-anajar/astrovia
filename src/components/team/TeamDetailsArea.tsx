import type { PublicTeamMember } from "@/types/content";
import Image from "@/components/shared/AppImage";

interface TeamDetailsAreaProps {
    member: PublicTeamMember;
}

const excludedDetailLabels = new Set([
    "location",
    "based in",
    "phone",
    "phone number",
    "email",
    "experience",
]);

const TeamDetailsArea = ({ member }: TeamDetailsAreaProps) => {
    const details = member.details.filter(
        ({ label }) => !excludedDetailLabels.has(label.trim().toLowerCase()),
    );
    const nameParts = member.name.split(/\s+/);

    return (
        <div className="tp-team-details-area tp-team-details-ptb pb-110">
            <div className="container container-1230">
                <div className="row">
                    <div className="col-lg-6">
                        <div className="tp-team-details-wrap mb-30">
                            <div className="tp-team-details-thumb mb-40">
                                <Image
                                    style={{ width: "100%", height: "auto" }}
                                    width={845}
                                    height={862}
                                    src={member.image}
                                    alt={`${member.name}, ${member.role} at Astrovia Agency`}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="col-xxl-5 col-xl-6 col-lg-6">
                        <div className="tp-team-details-wrapper mr-115 mb-30">
                            <div className="tp-team-details-text">
                                <h1 className="tp-section-title fs-92 tp-ff-sequel-semi-bold mb-15">
                                    {nameParts.map((word, index) => (
                                        <span key={`${word}-${index}`}>
                                            {word}
                                            {index < nameParts.length - 1 ? <br /> : null}
                                        </span>
                                    ))}
                                </h1>
                                <span className="tp-team-details-text-sub mb-30 d-inline-block">
                                    {member.role}
                                </span>
                                <p>{member.description}</p>
                            </div>

                            {details.length ? (
                                <div className="tp-team-details-more mb-50">
                                    <h2 className="tp-team-details-more-title">
                                        More details
                                    </h2>
                                    <ul>
                                        {details.map((item, index) => (
                                            <li key={`${item.label}-${index}`}>
                                                <span>{item.label}:</span> {item.value}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ) : null}

                            {member.skills.length ? (
                                <div className="tp-team-details-skills mb-50">
                                    <h2 className="tp-team-details-more-title mb-35">
                                        My Skills
                                    </h2>
                                    <ul className="tp-team-details-skill-tags">
                                        {member.skills.map((skill) => (
                                            <li key={skill}>{skill}</li>
                                        ))}
                                    </ul>
                                </div>
                            ) : null}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TeamDetailsArea;
