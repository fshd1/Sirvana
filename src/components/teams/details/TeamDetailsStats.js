import {
  LuShield,
  LuUsers,
  LuClock,
  LuChartNoAxesColumnIncreasing,
} from "react-icons/lu";

import {
  PLAYER_RANKS,
  PLAYER_PLAY_TIMES,
} from "../../../constants/playerFilters";

function TeamDetailsStats({ team }) {
  const rankLabel =
    PLAYER_RANKS.find((rank) => rank.value === team.averageRank)?.label ||
    "نامشخص";

  const playTimeLabel =
    PLAYER_PLAY_TIMES.find((time) => time.value === team.playTime)?.label ||
    "نامشخص";

  const stats = [
    {
      label: "میانگین رنک",
      value: rankLabel,
      icon: LuShield,
      color: "text-primary bg-primary/10",
      unverified: true,
    },
    {
      label: "میانگین MMR",
      value: team.averageMmr.toLocaleString("fa-IR"),
      icon: LuChartNoAxesColumnIncreasing,
      color: "text-success bg-success/10",
      unverified: true,
    },
    {
      label: "اعضای ترکیب اصلی",
      value: `${team.members.length.toLocaleString("fa-IR")} / ${team.maxMembers.toLocaleString("fa-IR")}`,
      icon: LuUsers,
      color: "text-info bg-info/10",
    },
    {
      label: "زمان تمرین",
      value: playTimeLabel,
      icon: LuClock,
      color: "text-warning bg-warning/10",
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
              className={`flex size-11 items-center justify-center rounded-xl ${stat.color}`}
            >
              <Icon className="size-5" />
            </div>

            <span className="text-xs text-muted sm:text-sm">{stat.label}</span>

            <span className="wrap-break-word text-lg font-black sm:text-xl">
              {stat.value}
            </span>

            {stat.unverified && (
              <span className="text-xs text-warning">تأیید نشده</span>
            )}
          </div>
        );
      })}
    </section>
  );
}

export default TeamDetailsStats;
