import { mockTeams } from "./mockTeams";
import { mockTournamentRegistrations } from "./mockTournamentRegistrations";
import { mockTournaments } from "./mockTournaments";

const organizedTournamentIds = ["1", "6"];

export const mockMyOrganizedTournaments = mockTournaments
  .filter((tournament) =>
    organizedTournamentIds.includes(String(tournament.id)),
  )
  .map((tournament) => ({
    ...tournament,
    pendingRequests: mockTournamentRegistrations.filter(
      (registration) =>
        String(registration.tournamentId) === String(tournament.id) &&
        registration.status === "pending",
    ).length,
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
