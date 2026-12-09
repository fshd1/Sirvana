import { notFound, redirect } from "next/navigation";

import { auth } from "../../../../../../auth";

import Container from "../../../../../components/ui/Container";

import TeamDashboard from "../../../../../components/teams/management/dashboard/TeamDashboard";

import { mockMyTeams } from "../../../../../data/mockMyTemas";
import { mockPlayers } from "../../../../../data/mockPlayers";
import { mockTeamDetails } from "../../../../../data/mockTeamDetails";
import { mockTeamRequests } from "../../../../../data/mockTeamRequests";

export const metadata = {
  title: "مدیریت تیم | سیروانا",
};

async function TeamDashboardPage({ params }) {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const { id } = await params;

  const team = mockMyTeams.find((item) => String(item.id) === String(id));

  if (!team) {
    notFound();
  }

  const details = mockTeamDetails[id] || {};

  const members = (details.members || [])
    .map((member) => {
      const player = mockPlayers.find(
        (item) => String(item.id) === String(member.playerId),
      );

      if (!player) return null;

      return {
        ...player,
        teamRole: member.role,
        isCaptain: String(player.id) === String(details.captainId),
      };
    })
    .filter(Boolean);

  const requests = (mockTeamRequests[id] || [])
    .map((request) => {
      const player = mockPlayers.find(
        (item) => String(item.id) === String(request.playerId),
      );

      if (!player) return null;

      return {
        ...request,
        player,
      };
    })
    .filter(Boolean);

  return (
    <Container className="py-6 lg:py-10">
      <TeamDashboard
        key={id}
        initialTeam={team}
        initialMembers={members}
        initialRequests={team.membershipRole === "member" ? [] : requests}
      />
    </Container>
  );
}

export default TeamDashboardPage;
