import PlayerCard from "./PlayerCard";

function PlayersGrid({ players, view }) {
  return (
    <div
      className={`grid min-w-0 gap-4 ${
        view === "list"
          ? "grid-cols-1"
          : "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"
      }`}
    >
      {players.map((player) => (
        <PlayerCard key={player.id} player={player} />
      ))}
    </div>
  );
}

export default PlayersGrid;
