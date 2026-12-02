import { notFound } from "next/navigation";

import Container from "../../../../components/ui/Container";

import PlayerProfileHeader from "../../../../components/players/profile/PlayerProfileHeader";

import PlayerProfileContent from "../../../../components/players/profile/PlayerProfileContent";

import { mockPlayerDetails } from "../../../../data/mockPlayerDetails";
import { mockPlayers } from "../../../../data/mockPlayers";

export function generateStaticParams() {
  return mockPlayers.map((player) => ({
    id: String(player.id),
  }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;

  const player = mockPlayers.find((item) => String(item.id) === id);

  if (!player) {
    return {
      title: "بازیکن یافت نشد | سیروانا",
    };
  }

  return {
    title: `پروفایل ${player.username} | سیروانا`,
    description: `مشاهده اطلاعات و پروفایل بازیکن ${player.username} در سیروانا`,
  };
}

async function PlayerProfilePage({ params }) {
  const { id } = await params;

  const player = mockPlayers.find((item) => String(item.id) === id);

  if (!player) {
    notFound();
  }

  const playerDetails = {
    ...player,
    ...mockPlayerDetails[id],
  };

  return (
    <Container className="flex flex-col gap-5 py-6 lg:gap-8 lg:py-10">
      <PlayerProfileHeader player={playerDetails} />

      <PlayerProfileContent player={playerDetails} />
    </Container>
  );
}

export default PlayerProfilePage;
