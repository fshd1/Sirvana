import { redirect } from "next/navigation";

import { auth } from "../../../../../auth";

import PostForm from "../../../../components/posts/form/PostForm";
import Container from "../../../../components/ui/Container";

import { mockMyTeams } from "../../../../data/mockMyTeams";

export const metadata = {
  title: "ثبت آگهی جدید | سیروانا",
};

async function CreatePostPage({ searchParams }) {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const query = await searchParams;

  const selectedTeam = mockMyTeams.find(
    (team) =>
      String(team.id) === query.teamId && team.membershipRole === "owner",
  );

  const initialValues =
    query.type === "lfp" && selectedTeam
      ? {
          type: "lfp",
          teamId: selectedTeam.id,
        }
      : {};

  const author = {
    username:
      session.user.name ||
      session.user.email?.split("@")[0] ||
      "بازیکن سیروانا",

    avatar: "/images/profile/avatar.webp",
  };

  return (
    <Container className="py-6 lg:py-10">
      <PostForm
        key={selectedTeam?.id || "new"}
        author={author}
        initialValues={initialValues}
      />
    </Container>
  );
}

export default CreatePostPage;
