"use client";

import { useState } from "react";

import TournamentDetailsHeader from "./TournamentDetailsHeader";
import TournamentDetailsTabs from "./TournamentDetailsTabs";
import TournamentOverview from "./TournamentOverview";
import TournamentRules from "./TournamentRules";
import TournamentPrizes from "./TournamentPrizes";
import TournamentTeams from "./TournamentTeams";
import TournamentBracket from "./TournamentBracket";
import TournamentRegistration from "./TournamentRegistration";

function TournamentDetailsContent({ tournament, details, teams }) {
  const [activeTab, setActiveTab] = useState("overview");

  function renderContent() {
    switch (activeTab) {
      case "rules":
        return <TournamentRules rules={details.rules} />;

      case "prizes":
        return (
          <TournamentPrizes
            prizePool={tournament.prizePool}
            prizes={details.prizes}
          />
        );

      case "teams":
        return <TournamentTeams tournament={tournament} teams={teams} />;

      case "bracket":
        return <TournamentBracket />;

      case "overview":
      default:
        return <TournamentOverview tournament={tournament} details={details} />;
    }
  }

  return (
    <div className="flex min-w-0 flex-col gap-6 lg:gap-8">
      <TournamentDetailsHeader tournament={tournament} />

      <div className="grid min-w-0 items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <main className="flex min-w-0 flex-col gap-5">
          <TournamentDetailsTabs
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />

          {renderContent()}
        </main>

        <TournamentRegistration tournament={tournament} />
      </div>
    </div>
  );
}

export default TournamentDetailsContent;
