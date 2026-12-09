export function formatTournamentDate(date) {
  if (!date) return "اعلام نشده";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "اعلام نشده";
  }

  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "Asia/Tehran",
  }).format(parsedDate);
}

export function formatTournamentPrice(amount) {
  return amount === 0 ? "رایگان" : `${amount.toLocaleString("fa-IR")} تومان`;
}

export function canRegisterTournament(tournament) {
  return (
    tournament.status === "registration" &&
    tournament.registeredTeams < tournament.maxTeams
  );
}
