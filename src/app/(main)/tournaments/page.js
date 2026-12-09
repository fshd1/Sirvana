import Container from "../../../components/ui/Container";

import TournamentHero from "../../../components/tournaments/TournamentHero";
import TournamentsContent from "../../../components/tournaments/TournamentsContent";

import { mockTournaments } from "../../../data/mockTournaments";

export const metadata = {
  title: "تورنمنت‌ها | سیروانا",
  description: "مشاهده و شرکت در تورنمنت‌های دوتا ۲ در جامعه سیروانا",
};

function TournamentsPage() {
  const featuredTournament = mockTournaments.find(
    (tournament) => tournament.isFeatured,
  );

  return (
    <Container className="flex min-w-0 flex-col gap-8 py-6 lg:gap-10 lg:py-10">
      {featuredTournament && <TournamentHero tournament={featuredTournament} />}

      <TournamentsContent initialTournaments={mockTournaments} />
    </Container>
  );
}

export default TournamentsPage;
