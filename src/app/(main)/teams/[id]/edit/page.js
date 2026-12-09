import { notFound, redirect } from "next/navigation";

import { auth } from "../../../../../../auth";

import Container from "../../../../../components/ui/Container";
import TeamForm from "../../../../../components/teams/form/TeamForm";

import { mockTeams } from "../../../../../data/mockTeams";
import { mockTeamDetails } from "../../../../../data/mockTeamDetails";

export const metadata = {
  title: "ویرایش اطلاعات تیم | سیروانا",
};

async function EditTeamPage({ params }) {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const { id } = await params;

  const team = mockTeams.find((item) => String(item.id) === String(id));

  if (!team) {
    notFound();
  }

  const details = mockTeamDetails[id] || {};

  const initialValues = {
    name: team.name,
    tag: team.tag,
    description: team.description,
    bio: details.bio || "",
    location: details.location || "",
    playTime: details.playTime || "",
    isRecruiting: team.isRecruiting,
    logo: team.logo || null,
    cover: details.cover || null,
  };

  return (
    <Container className="py-6 lg:py-10">
      <TeamForm
        key={id}
        initialValues={initialValues}
        mode="edit"
        backHref={`/teams/${id}`}
        membersCount={team.membersCount}
      />
    </Container>
  );
}

export default EditTeamPage;
