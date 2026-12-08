import { LuUsers } from "react-icons/lu";

import ProfilePanel from "../../profile/ProfilePanel";
import TeamMemberCard from "./TeamMemberCard";

import { TEAM_POSITIONS } from "../../../constants/TeamPositions";

function TeamRoster({ members }) {
  return (
    <ProfilePanel title="ترکیب اصلی تیم" icon={LuUsers}>
      <div className="flex min-w-0 flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted">بازیکنان ترکیب اصلی بر اساس نقش</p>

          <span className="rounded-lg bg-primary/10 px-3 py-2 text-xs font-bold text-primary">
            {members.length.toLocaleString("fa-IR")}
            {" از ۵ بازیکن"}
          </span>
        </div>

        <div className="grid min-w-0 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {TEAM_POSITIONS.map((position) => {
            const member = members.find(
              (item) => item.teamRole === position.role,
            );

            return (
              <TeamMemberCard
                key={position.role}
                position={position}
                member={member}
              />
            );
          })}
        </div>
      </div>
    </ProfilePanel>
  );
}

export default TeamRoster;
