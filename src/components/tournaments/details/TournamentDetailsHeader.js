import Image from "next/image";
import Link from "next/link";

import {
  LuArrowRight,
  LuTrophy,
  LuUsers,
  LuCalendarDays,
  LuWifi,
} from "react-icons/lu";

import { SiDota2 } from "react-icons/si";

import { TOURNAMENT_STATUS_CONFIG } from "../../../constants/tournaments";

import {
  formatTournamentDate,
  formatTournamentPrice,
} from "../../../components/utils/tournament";

function TournamentDetailsHeader({ tournament }) {
  const status = TOURNAMENT_STATUS_CONFIG[tournament.status];

  const stats = [
    {
      label: "مجموع جوایز",
      value: formatTournamentPrice(tournament.prizePool),
      icon: LuTrophy,
      color: "text-warning",
    },
    {
      label: "ظرفیت تیم‌ها",
      value: `${tournament.registeredTeams.toLocaleString("fa-IR")} از ${tournament.maxTeams.toLocaleString("fa-IR")} تیم`,
      icon: LuUsers,
      color: "text-primary",
    },
    {
      label: "شروع مسابقات",
      value: formatTournamentDate(tournament.startDate),
      icon: LuCalendarDays,
      color: "text-info",
    },
    {
      label: "نوع برگزاری",
      value: tournament.isOnline ? "آنلاین" : "حضوری",
      icon: LuWifi,
      color: "text-success",
    },
  ];

  return (
    <div className="flex min-w-0 flex-col gap-5">
      <Link
        href="/tournaments"
        className="flex w-fit items-center gap-2 text-sm text-muted transition-colors hover:text-primary"
      >
        <LuArrowRight className="size-5" />
        بازگشت به تورنمنت‌ها
      </Link>

      <section className="overflow-hidden rounded-3xl border border-border bg-surface">
        <div className="relative isolate flex min-h-72 items-end overflow-hidden bg-[#151925] sm:min-h-80 lg:min-h-96">
          <Image
            src={tournament.image}
            alt={tournament.title}
            fill
            sizes="100vw"
            className="-z-10 object-cover"
          />

          <div className="absolute inset-0 -z-10 bg-linear-to-t from-black via-black/40 to-transparent" />

          <div className="flex min-w-0 flex-col gap-4 p-5 text-white sm:p-8 lg:p-10">
            <span className="w-fit rounded-lg border border-white/15 bg-black/50 px-3 py-2 text-xs font-bold backdrop-blur-md">
              {status?.label}
            </span>

            <h1 className="text-2xl leading-relaxed font-black sm:text-3xl lg:text-4xl">
              {tournament.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-sm text-white/70">
              <span className="flex items-center gap-2">
                <SiDota2 className="size-5 text-red-400" />
                Dota 2
              </span>

              <span dir="ltr">5 vs 5</span>

              <span>برگزارکننده: {tournament.organizer}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 p-4 lg:grid-cols-4 lg:p-6">
          {stats.map(({ label, value, icon: Icon, color }) => (
            <div
              key={label}
              className="flex min-w-0 flex-col gap-3 rounded-xl border border-border bg-surface-elevated/40 p-4"
            >
              <Icon className={`size-6 ${color}`} />

              <span className="text-xs text-muted">{label}</span>

              <span className="text-sm font-bold sm:text-base">{value}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default TournamentDetailsHeader;
