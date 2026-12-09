import { redirect } from "next/navigation";

import { auth } from "../../../../../auth";

import Container from "../../../../components/ui/Container";

import TournamentForm from "../../../../components/tournaments/form/TournamentForm";

export const metadata = {
  title: "برگزاری تورنمنت | سیروانا",
};

async function CreateTournamentPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const organizer = {
    id: session.user.id,
    username: session.user.username || session.user.name || "برگزارکننده",
  };

  return (
    <Container className="py-6 lg:py-10">
      <TournamentForm organizer={organizer} />
    </Container>
  );
}

export default CreateTournamentPage;
