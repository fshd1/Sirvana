import { notFound } from "next/navigation";

import Container from "../../../../components/ui/Container";
import TournamentDetailsContent from "../../../../components/tournaments/details/TournamentDetailsContent";

import { mockTournaments } from "../../../../data/mockTournaments";
import { mockTournamentDetails } from "../../../../data/mockTournamentDetails";
import { mockTeams } from "../../../../data/mockTeams";

export function generateStaticParams() {
  return mockTournaments.map((tournament) => ({
    id: String(tournament.id),
  }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;

  const tournament = mockTournaments.find((item) => String(item.id) === id);

  return {
    title: tournament
      ? `${tournament.title} | سیروانا`
      : "تورنمنت یافت نشد | سیروانا",

    description: tournament?.description,
  };
}

async function TournamentDetailsPage({ params }) {
  const { id } = await params;

  const tournament = mockTournaments.find((item) => String(item.id) === id);

  if (!tournament) notFound();

  const details = mockTournamentDetails[id] ?? {};

  const teams = mockTeams.filter((team) =>
    (details.teamIds ?? []).includes(String(team.id)),
  );

  return (
    <Container className="py-6 lg:py-10">
      <TournamentDetailsContent
        tournament={tournament}
        details={details}
        teams={teams}
      />
    </Container>
  );
}

export default TournamentDetailsPage;
