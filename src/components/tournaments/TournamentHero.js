import Link from "next/link";

import {
  LuTrophy,
  LuCrown,
  LuUsers,
  LuWifi,
  LuArrowLeft,
  LuCoins,
} from "react-icons/lu";

import { SiDota2 } from "react-icons/si";

import TournamentCountdown from "./TournamentCountdown";

function TournamentHero({ tournament }) {
  return (
    <section className="relative isolate min-w-0 overflow-hidden rounded-3xl border border-primary/20 bg-[#151925] text-white">
      {/* Background */}

      <div className="absolute inset-0 -z-10 bg-linear-to-l from-[#0b0e16] via-[#351c25] to-[#151925]" />

      <div
        className="absolute inset-0 -z-10 bg-cover bg-center opacity-40"
        style={{
          backgroundImage: `url("${tournament.image}")`,
        }}
      />

      <div className="absolute inset-0 -z-10 bg-linear-to-l from-black/80 via-black/30 to-black/40" />

      {/* Content */}

      <div className="grid min-w-0 items-center gap-8 p-6 sm:p-8 lg:min-h-80 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:p-10">
        <div className="flex min-w-0 flex-col gap-5">
          <span className="flex w-fit items-center gap-2 rounded-lg border border-amber-400/20 bg-amber-400/10 px-3 py-2 text-xs font-bold text-amber-300">
            <LuCrown className="size-4" />
            تورنمنت ویژه
          </span>

          <div className="flex flex-col gap-4">
            <h1 className="text-2xl leading-relaxed font-black sm:text-3xl lg:text-4xl">
              {tournament.title}
            </h1>

            <p className="max-w-xl text-sm leading-8 text-white/70">
              {tournament.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <span className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-xs">
              <SiDota2 className="size-5 text-primary" />
              Dota 2
            </span>

            <span className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-xs">
              <LuUsers className="size-5" />

              {tournament.maxTeams.toLocaleString("fa-IR")}
              {" تیم"}
            </span>

            <span className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-xs">
              <LuWifi className="size-5" />
              آنلاین
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex size-12 items-center justify-center rounded-xl bg-amber-400/10 text-amber-300">
              <LuCoins className="size-6" />
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-xs text-white/60">مجموع جوایز</span>

              <span className="text-lg font-black text-amber-300 sm:text-xl">
                {tournament.prizePool.toLocaleString("fa-IR")}
                {" تومان"}
              </span>
            </div>
          </div>
        </div>

        {/* Countdown Card */}

        <div className="flex min-w-0 flex-col gap-5 rounded-2xl border border-white/15 bg-black/40 p-4 backdrop-blur-md sm:p-6">
          <TournamentCountdown targetDate={tournament.startDate} />

          {tournament.status === "registration" &&
            tournament.registeredTeams < tournament.maxTeams && (
              <Link
                href={`/tournaments/${tournament.id}/register`}
                prefetch={false}
                className="flex min-h-12 items-center justify-center gap-3 rounded-xl bg-primary px-4 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary-hover"
              >
                <LuTrophy className="size-5" />
                ثبت‌نام در تورنمنت
                <LuArrowLeft className="size-5" />
              </Link>
            )}

          <Link
            href={`/tournaments/${tournament.id}`}
            prefetch={false}
            className="flex min-h-11 items-center justify-center rounded-xl border border-white/15 text-sm text-white/80 transition-colors hover:bg-white/10"
          >
            مشاهده جزئیات مسابقه
          </Link>
        </div>
      </div>
    </section>
  );
}

export default TournamentHero;
