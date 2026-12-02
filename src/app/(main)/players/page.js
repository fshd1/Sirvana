import PlayersContent from "../../../components/players/PlayersContent";
import PlayersHero from "../../../components/players/PlayersHero";

export const metadata = {
  title: "جستجوی بازیکنان | سیروانا",
  description: "بازیکنان Dota 2 را بر اساس نقش، رتبه و زمان بازی پیدا کنید.",
};

function PlayersPage() {
  return (
    <>
      <PlayersHero />
      <PlayersContent />
    </>
  );
}

export default PlayersPage;
