import TeamRoster from "./TeamRoster";
import TeamAbout from "./TeamAbout";
import TeamRecruitment from "./TeamRecruitment";
import TeamTournamentHistory from "./TeamTournamentHistory";

function TeamDetailsContent({ team }) {
  return (
    <div className="grid min-w-0 items-start gap-6 lg:grid-cols-[minmax(0,2.3fr)_minmax(0,1fr)]">
      {/* Main Content */}

      <div className="flex min-w-0 flex-col gap-6">
        <TeamRoster members={team.members} />

        <TeamRecruitment posts={team.recruitmentPosts} />

        <TeamTournamentHistory tournaments={team.tournaments} />
      </div>

      {/* Sidebar */}

      <aside className="min-w-0">
        <TeamAbout team={team} />
      </aside>
    </div>
  );
}

export default TeamDetailsContent;
