import { LuShield, LuCrown, LuUsers, LuInbox } from "react-icons/lu";

function MyTeamsStats({ teams }) {
  const ownedTeams = teams.filter(
    (team) => team.membershipRole === "owner",
  ).length;

  const joinedTeams = teams.filter(
    (team) => team.membershipRole !== "owner",
  ).length;

  const pendingRequests = teams
    .filter((team) => team.membershipRole !== "member")
    .reduce((total, team) => total + team.pendingRequests, 0);

  const stats = [
    {
      label: "کل تیم‌ها",
      value: teams.length,
      icon: LuShield,
      color: "bg-primary/10 text-primary",
    },
    {
      label: "تیم‌های تحت مالکیت",
      value: ownedTeams,
      icon: LuCrown,
      color: "bg-warning/10 text-warning",
    },
    {
      label: "عضویت در تیم‌ها",
      value: joinedTeams,
      icon: LuUsers,
      color: "bg-success/10 text-success",
    },
    {
      label: "درخواست‌های عضویت",
      value: pendingRequests,
      icon: LuInbox,
      color: "bg-info/10 text-info",
    },
  ];

  return (
    <section className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.label}
            className="flex min-w-0 flex-col gap-4 rounded-2xl border border-border bg-surface p-4 sm:p-5"
          >
            <div
              className={`flex size-12 items-center justify-center rounded-xl ${stat.color}`}
            >
              <Icon className="size-6" />
            </div>

            <span className="text-xs leading-6 text-muted sm:text-sm">
              {stat.label}
            </span>

            <span className="text-2xl font-black">
              {stat.value.toLocaleString("fa-IR")}
            </span>
          </div>
        );
      })}
    </section>
  );
}

export default MyTeamsStats;
