import { notFound } from "next/navigation";

import Container from "../../../../components/ui/Container";

import TeamDetailsContent from "../../../../components/teams/details/TeamDetailsContent";
import TeamDetailsHeader from "../../../../components/teams/details/TeamDetailsHeader";
import TeamDetailsStats from "../../../../components/teams/details/TeamDetailsStats";

import { mockPlayers } from "../../../../data/mockPlayers";
import { mockRecruitmentPosts } from "../../../../data/mockRecruitmentPosts";
import { mockTeamDetails } from "../../../../data/mockTeamDetails";
import { mockTeams } from "../../../../data/mockTeams";

function getTeam(id) {
  const team = mockTeams.find((item) => String(item.id) === String(id));

  if (!team) return null;

  const details = mockTeamDetails[id] || {};

  const members = (details.members || [])
    .map((member) => {
      const player = mockPlayers.find(
        (item) => String(item.id) === String(member.playerId),
      );

      if (!player) return null;

      return {
        ...player,
        teamRole: member.role,
        isCaptain: String(player.id) === String(details.captainId),
      };
    })
    .filter(Boolean);

  const recruitmentPosts = mockRecruitmentPosts.filter(
    (post) =>
      post.type === "lfp" &&
      (details.recruitmentPostIds || []).includes(String(post.id)),
  );

  return {
    ...team,
    ...details,
    members,
    recruitmentPosts,
  };
}

export function generateStaticParams() {
  return mockTeams.map((team) => ({
    id: String(team.id),
  }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;

  const team = getTeam(id);

  if (!team) {
    return {
      title: "تیم یافت نشد | سیروانا",
    };
  }

  return {
    title: `${team.name} | سیروانا`,
    description: team.description,
  };
}

async function TeamDetailsPage({ params }) {
  const { id } = await params;

  const team = getTeam(id);

  if (!team) notFound();

  return (
    <Container className="flex min-w-0 flex-col gap-6 py-6 lg:gap-8 lg:py-10">
      <TeamDetailsHeader team={team} />

      <TeamDetailsStats team={team} />

      <TeamDetailsContent team={team} />
    </Container>
  );
}

export default TeamDetailsPage;
