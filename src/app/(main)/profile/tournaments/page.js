import { redirect } from "next/navigation";

import { auth } from "../../../../../auth";

import Container from "../../../../components/ui/Container";

import MyTournamentsContent from "../../../../components/tournaments/management/MyTournamentsContent";

import {
  mockMyOrganizedTournaments,
  mockMyParticipatedTournaments,
} from "../../../../data/mockMyTournaments";

export const metadata = {
  title: "تورنمنت‌های من | سیروانا",
};

async function MyTournamentsPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  return (
    <Container className="py-6 lg:py-10">
      <MyTournamentsContent
        organizedTournaments={mockMyOrganizedTournaments}
        participatedTournaments={mockMyParticipatedTournaments}
      />
    </Container>
  );
}

export default MyTournamentsPage;
