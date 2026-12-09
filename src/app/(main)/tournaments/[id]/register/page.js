import { notFound, redirect } from "next/navigation";

import { auth } from "../../../../../../auth";

import Container from "../../../../../components/ui/Container";

import TournamentRegistrationForm from "../../../../../components/tournaments/registration/TournamentRegistrationForm";

import { mockTournaments } from "../../../../../data/mockTournaments";
import { mockTournamentDetails } from "../../../../../data/mockTournamentDetails";
import { mockTournamentRegistrations } from "../../../../../data/mockTournamentRegistrations";

import { mockMyTeams } from "../../../../../data/mockMyTemas";
import { mockTeamDetails } from "../../../../../data/mockTeamDetails";
import { mockPlayers } from "../../../../../data/mockPlayers";

export const metadata = {
  title: "ثبت‌نام در تورنمنت | سیروانا",
};

async function TournamentRegisterPage({ params }) {
  const { id } = await params;

  const tournament = mockTournaments.find((item) => String(item.id) === id);

  if (!tournament) notFound();

  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const details = mockTournamentDetails[id] ?? {};

  const teams = mockMyTeams.map((team) => {
    const teamDetails = mockTeamDetails[team.id] ?? {};

    const roster = (teamDetails.members ?? [])
      .map((member) => {
        const player = mockPlayers.find(
          (item) => String(item.id) === String(member.playerId),
        );

        if (!player) return null;

        return {
          ...player,
          teamRole: member.role,
          isCaptain: String(player.id) === String(teamDetails.captainId),
        };
      })
      .filter(Boolean);

    return {
      ...team,
      roster,
    };
  });

  const registrations = mockTournamentRegistrations.filter(
    (item) => String(item.tournamentId) === id,
  );

  return (
    <Container className="py-6 lg:py-10">
      <TournamentRegistrationForm
        key={id}
        tournament={tournament}
        rules={details.rules ?? []}
        teams={teams}
        registrations={registrations}
      />
    </Container>
  );
}

export default TournamentRegisterPage;
