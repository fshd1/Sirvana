import { notFound, redirect } from "next/navigation";

import { auth } from "../../../../../../auth";

import Container from "../../../../../components/ui/Container";

import TournamentForm from "../../../../../components/tournaments/form/TournamentForm";

import { mockTournaments } from "../../../../../data/mockTournaments";
import { mockTournamentDetails } from "../../../../../data/mockTournamentDetails";

import { toTournamentDateTimeLocal } from "../../../../../utils/tournament";

export const metadata = {
  title: "ویرایش تورنمنت | سیروانا",
};

async function EditTournamentPage({ params }) {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const { id } = await params;

  const tournament = mockTournaments.find((item) => String(item.id) === id);

  if (!tournament) {
    notFound();
  }

  const details = mockTournamentDetails[id] ?? {};

  const organizer = {
    id: session.user.id,
    username: tournament.organizer,
  };

  const initialValues = {
    title: tournament.title,
    description: tournament.description,

    fullDescription: details.fullDescription || tournament.description,

    image: tournament.image || null,

    format: tournament.format,

    maxTeams: String(tournament.maxTeams),

    isOnline: tournament.isOnline,

    startDate: toTournamentDateTimeLocal(tournament.startDate),

    registrationDeadline: toTournamentDateTimeLocal(
      tournament.registrationDeadline,
    ),

    prizePool: String(tournament.prizePool),

    entryFee: tournament.entryFee,

    prizes: (details.prizes ?? []).map((prize, index) => ({
      id: `prize-${index + 1}`,
      position: prize.position,
      amount: String(prize.amount),
    })),

    rules: details.rules ?? [],
  };

  return (
    <Container className="py-6 lg:py-10">
      <TournamentForm
        key={id}
        organizer={organizer}
        initialValues={initialValues}
        mode="edit"
        backHref={`/tournaments/${id}`}
      />
    </Container>
  );
}

export default EditTournamentPage;
