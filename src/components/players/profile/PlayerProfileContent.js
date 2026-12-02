import PlayerAbout from "./PlayerAbout";
import PlayerAvailability from "./PlayerAvailability";
import PlayerFavoriteHeroes from "./PlayerFavoriteHeroes";
import PlayerRoles from "./PlayerRoles";
import PlayerTeamStatus from "./PlayerTeamStatus";

function PlayerProfileContent({ player }) {
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
      <div className="flex min-w-0 flex-col gap-5">
        <PlayerAbout bio={player.bio} />

        <PlayerRoles
          role={player.role}
          secondaryRoles={player.secondaryRoles}
        />

        <PlayerFavoriteHeroes heroes={player.favoriteHeroes} />
      </div>

      <div className="flex min-w-0 flex-col gap-5">
        <PlayerTeamStatus isLookingForTeam={player.isLookingForTeam} />

        <PlayerAvailability playTime={player.playTime} />
      </div>
    </div>
  );
}

export default PlayerProfileContent;
