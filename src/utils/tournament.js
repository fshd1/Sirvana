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

export function getTeamRegistrationError({
  team,
  roster = [],
  registrations = [],
  tournamentId,
}) {
  if (!team) {
    return "ابتدا یک تیم انتخاب کنید.";
  }

  if (team.membershipRole !== "owner") {
    return "فقط مالک تیم اجازه ثبت‌نام دارد.";
  }

  const isRegistered = registrations.some(
    (registration) =>
      String(registration.teamId) === String(team.id) &&
      String(registration.tournamentId) === String(tournamentId) &&
      ["pending", "approved"].includes(registration.status),
  );

  if (isRegistered) {
    return "این تیم قبلاً در تورنمنت ثبت‌نام کرده است.";
  }

  const uniquePlayers = new Set(roster.map((player) => String(player.id)));

  const requiredRoles = [
    "carry",
    "mid",
    "offlane",
    "soft_support",
    "hard_support",
  ];

  const hasCompleteRoster =
    roster.length === 5 &&
    uniquePlayers.size === 5 &&
    requiredRoles.every((role) =>
      roster.some((player) => player.teamRole === role),
    );

  if (!hasCompleteRoster) {
    return "ترکیب پنج بازیکن اصلی تیم کامل نیست.";
  }

  return null;
}

export function getTournamentRegistrationError(tournament, now) {
  if (tournament.status !== "registration") {
    return "ثبت‌نام این تورنمنت فعال نیست.";
  }

  if (tournament.registeredTeams >= tournament.maxTeams) {
    return "ظرفیت تورنمنت تکمیل شده است.";
  }

  const deadline = new Date(tournament.registrationDeadline).getTime();

  if (!Number.isFinite(deadline) || now >= deadline) {
    return "مهلت ثبت‌نام تورنمنت به پایان رسیده است.";
  }

  return null;
}
