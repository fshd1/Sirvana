import Container from "../ui/Container";
import LatestNews from "./LatestNews";
import LatestPosts from "./LatestPosts";
import TournamentBanner from "./TournamentBanner";

function HomeDashboard() {
  return (
    <Container className="mt-6 lg:mt-8">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-6">
        <div className="lg:col-start-1 lg:row-start-1">
          <TournamentBanner />
        </div>

        <div className="lg:col-start-2 lg:row-start-1 lg:row-span-2">
          <LatestPosts />
        </div>

        <div className="lg:col-start-1 lg:row-start-2">
          <LatestNews />
        </div>
      </div>
    </Container>
  );
}

export default HomeDashboard;
