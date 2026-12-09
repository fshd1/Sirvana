import { redirect } from "next/navigation";

import { auth } from "../../../../../auth";

import Container from "../../../../components/ui/Container";
import TeamForm from "../../../../components/teams/form/TeamForm";

export const metadata = {
  title: "ساخت تیم جدید | سیروانا",
  description: "ساخت تیم دوتا ۲ در جامعه سیروانا",
};

async function CreateTeamPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const founder = {
    id: session.user.id,
    username:
      session.user.name ||
      session.user.email?.split("@")[0] ||
      "بازیکن سیروانا",
  };

  return (
    <Container className="py-6 lg:py-10">
      <TeamForm founder={founder} />
    </Container>
  );
}

export default CreateTeamPage;
