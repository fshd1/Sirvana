import Container from "../../../components/ui/Container";

import TeamsContent from "../../../components/teams/TeamsContent";
import TeamsHero from "../../../components/teams/TeamsHero";

import { mockTeams } from "../../../data/mockTeams";

export const metadata = {
  title: "تیم‌ها | سیروانا",
  description: "جستجو و مشاهده تیم‌های جامعه ایرانی دوتا ۲ در سیروانا",
};

function TeamsPage() {
  return (
    <>
      <TeamsHero />

      <Container className="py-6 lg:py-10">
        <TeamsContent teams={mockTeams} />
      </Container>
    </>
  );
}

export default TeamsPage;
