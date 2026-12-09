import { redirect } from "next/navigation";

import { auth } from "../../../../../auth";

import MyTeamsContent from "../../../../components/teams/management/MyTeamsContent";
import Container from "../../../../components/ui/Container";

import { mockMyTeams } from "../../../../data/mockMyTemas";

export const metadata = {
  title: "تیم‌های من | سیروانا",
};

async function MyTeamsPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  return (
    <Container className="py-6 lg:py-10">
      <MyTeamsContent initialTeams={mockMyTeams} />
    </Container>
  );
}

export default MyTeamsPage;
