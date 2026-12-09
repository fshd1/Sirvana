import {
  LuTrophy,
  LuGamepad2,
  LuActivity,
  LuClipboardList,
} from "react-icons/lu";

function MyTournamentsStats({ organizedTournaments, participatedTournaments }) {
  const activeTournamentIds = new Set(
    [
      ...organizedTournaments,
      ...participatedTournaments.filter(
        (item) => item.registrationStatus === "approved",
      ),
    ]
      .filter((tournament) =>
        ["registration", "ongoing"].includes(tournament.status),
      )
      .map((tournament) => String(tournament.id)),
  );

  const pendingRequests = organizedTournaments.reduce(
    (total, tournament) => total + (tournament.pendingRequests ?? 0),
    0,
  );

  const stats = [
    {
      label: "تورنمنت‌های من",
      value: organizedTournaments.length,
      icon: LuTrophy,
      color: "bg-primary/10 text-primary",
    },
    {
      label: "ثبت‌نام تیم‌هایم",
      value: participatedTournaments.length,
      icon: LuGamepad2,
      color: "bg-info/10 text-info",
    },
    {
      label: "مسابقات فعال",
      value: activeTournamentIds.size,
      icon: LuActivity,
      color: "bg-success/10 text-success",
    },
    {
      label: "درخواست‌های در انتظار",
      value: pendingRequests,
      icon: LuClipboardList,
      color: "bg-warning/10 text-warning",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {stats.map(({ label, value, icon: Icon, color }) => (
        <div
          key={label}
          className="flex min-w-0 flex-col gap-4 rounded-2xl border border-border bg-surface p-4 sm:p-5"
        >
          <div
            className={`flex size-11 items-center justify-center rounded-xl ${color}`}
          >
            <Icon className="size-6" />
          </div>

          <span className="text-2xl font-black sm:text-3xl">
            {value.toLocaleString("fa-IR")}
          </span>

          <span className="text-xs leading-6 text-muted sm:text-sm">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}

export default MyTournamentsStats;
