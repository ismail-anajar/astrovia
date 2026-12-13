import TeamCard from "./subComponents/TeamCard";
import type { PublicTeamMember } from "@/types/content";

type TeamAreaProps = {
    members: PublicTeamMember[];
};

const TeamArea = ({ members }: TeamAreaProps) => {
    //display team data
    const displayTeamItem = members;

    return (
        <div className="ca-team-area pb-115">
            <div className="container">
                <div className="row">
                    {/* single team item */}
                    {
                        displayTeamItem.map((item) => (
                            <TeamCard key={item.id} item={item} />
                        ))
                    }
                </div>
            </div>
        </div>
    );
};

export default TeamArea;
