import { notFound, redirect } from "next/navigation";

import { auth } from "../../../../../../auth";

import Container from "../../../../../components/ui/Container";

import TournamentDashboard from "../../../../../components/tournaments/management/dashboard/TournamentDashboard";

import { mockMyOrganizedTournaments } from "../../../../../data/mockMyTournaments";

import { mockTournamentRegistrations } from "../../../../../data/mockTournamentRegistrations";

import { mockTeams } from "../../../../../data/mockTeams";

export const metadata = {
  title: "مدیریت تورنمنت | سیروانا",
};

async function TournamentDashboardPage({ params }) {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const { id } = await params;

  const tournament = mockMyOrganizedTournaments.find(
    (item) => String(item.id) === id,
  );

  if (!tournament) {
    notFound();
  }

  const registrations = mockTournamentRegistrations
    .filter((registration) => String(registration.tournamentId) === id)
    .map((registration) => {
      const team = mockTeams.find(
        (item) => String(item.id) === String(registration.teamId),
      );

      if (!team) return null;

      return {
        ...registration,
        team,
      };
    })
    .filter(Boolean);

  return (
    <Container className="py-6 lg:py-10">
      <TournamentDashboard
        key={id}
        initialTournament={tournament}
        initialRegistrations={registrations}
      />
    </Container>
  );
}

export default TournamentDashboardPage;
