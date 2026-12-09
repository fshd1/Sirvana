import { mockTournaments } from "./mockTournaments";
import { mockTeams } from "./mockTeams";
import { mockTournamentRegistrations } from "./mockTournamentRegistrations";

const organizedTournamentIds = ["1", "6"];

const pendingRequests = {
  1: 4,
  6: 2,
};

export const mockMyOrganizedTournaments = mockTournaments
  .filter((tournament) =>
    organizedTournamentIds.includes(String(tournament.id)),
  )
  .map((tournament) => ({
    ...tournament,
    pendingRequests: pendingRequests[String(tournament.id)] ?? 0,
  }));

const myTeamIds = ["1", "3", "5"];

export const mockMyParticipatedTournaments = mockTournamentRegistrations
  .filter((registration) => myTeamIds.includes(String(registration.teamId)))
  .map((registration) => {
    const tournament = mockTournaments.find(
      (item) => String(item.id) === String(registration.tournamentId),
    );

    const team = mockTeams.find(
      (item) => String(item.id) === String(registration.teamId),
    );

    if (!tournament || !team) return null;

    return {
      ...tournament,
      registrationId: registration.id,
      registrationStatus: registration.status,
      team,
    };
  })
  .filter(Boolean);
