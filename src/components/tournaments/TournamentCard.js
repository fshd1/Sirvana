import Link from "next/link";

import {
  LuArrowLeft,
  LuCalendarDays,
  LuCoins,
  LuSwords,
  LuTrophy,
  LuUsers,
  LuWifi,
} from "react-icons/lu";

import { SiDota2 } from "react-icons/si";

import {
  TOURNAMENT_FORMATS,
  TOURNAMENT_STATUS_CONFIG,
} from "../../constants/tournaments";

function formatDate(date) {
  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "Asia/Tehran",
  }).format(new Date(date));
}

function TournamentCard({ tournament }) {
  const status = TOURNAMENT_STATUS_CONFIG[tournament.status];

  const format = TOURNAMENT_FORMATS.find(
    (item) => item.value === tournament.format,
  );

  const capacity = Math.min(
    100,
    (tournament.registeredTeams / tournament.maxTeams) * 100,
  );

  const isFull = tournament.registeredTeams >= tournament.maxTeams;

  const canRegister = tournament.status === "registration" && !isFull;

  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-primary/40">
      {/* Banner */}

      <div className="relative isolate h-44 overflow-hidden bg-[#151925] sm:h-48">
        <div className="absolute inset-0 -z-10 bg-linear-to-br from-[#49212a] to-[#151925]" />

        <div
          className="absolute inset-0 -z-10 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
          style={{
            backgroundImage: `url("${tournament.image}")`,
          }}
        />

        <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/70 to-transparent" />

        <span className="absolute inset-s-3 top-3 flex items-center gap-2 rounded-lg border border-white/10 bg-black/60 px-3 py-2 text-xs text-white backdrop-blur-md">
          <span
            className={`size-2 rounded-full ${
              tournament.status === "ongoing"
                ? "bg-green-400"
                : tournament.status === "registration"
                  ? "bg-red-400"
                  : tournament.status === "upcoming"
                    ? "bg-blue-400"
                    : "bg-gray-400"
            }`}
          />

          {status?.label}
        </span>

        <div className="absolute inset-e-4 bottom-4 flex items-center gap-2 text-white">
          <SiDota2 className="size-7 text-red-400" />

          <span className="text-sm font-black">DOTA 2</span>
        </div>
      </div>

      {/* Content */}

      <div className="flex flex-1 flex-col gap-5 p-5">
        <div className="flex min-w-0 flex-col gap-3">
          <Link
            href={`/tournaments/${tournament.id}`}
            prefetch={false}
            className="line-clamp-1 text-base font-bold transition-colors hover:text-primary"
          >
            {tournament.title}
          </Link>

          <p className="line-clamp-2 min-h-12 text-xs leading-6 text-muted">
            {tournament.description}
          </p>

          <span className="text-xs text-muted">
            برگزارکننده: {tournament.organizer}
          </span>
        </div>

        {/* Prize Pool */}

        <div className="flex items-center gap-3 rounded-xl border border-warning/20 bg-warning/5 p-4">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-warning/10 text-warning">
            <LuTrophy className="size-6" />
          </div>

          <div className="flex min-w-0 flex-col gap-2">
            <span className="text-xs text-muted">مجموع جوایز</span>

            <span className="text-sm font-black text-warning sm:text-base">
              {tournament.prizePool.toLocaleString("fa-IR")}
              {" تومان"}
            </span>
          </div>
        </div>

        {/* Tournament Information */}

        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2 text-xs text-muted">
            <LuUsers className="size-4 shrink-0 text-primary" />

            {tournament.maxTeams.toLocaleString("fa-IR")}
            {" تیم"}
          </div>

          <div className="flex items-center gap-2 text-xs text-muted">
            <LuWifi className="size-4 shrink-0 text-primary" />

            {tournament.isOnline ? "آنلاین" : "حضوری"}
          </div>

          <div className="flex items-center gap-2 text-xs text-muted">
            <LuSwords className="size-4 shrink-0 text-primary" />5 vs 5
          </div>

          <div className="flex items-center gap-2 text-xs text-muted">
            <LuCoins className="size-4 shrink-0 text-primary" />

            {tournament.entryFee === 0
              ? "ورودی رایگان"
              : `${tournament.entryFee.toLocaleString("fa-IR")} تومان`}
          </div>
        </div>

        <div className="rounded-lg bg-surface-elevated/50 px-3 py-2 text-center text-xs text-muted">
          {format?.label}
        </div>

        {/* Capacity */}

        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="text-muted">ظرفیت ثبت‌نام</span>

            <span className="font-bold">
              {tournament.registeredTeams.toLocaleString("fa-IR")}
              {" از "}
              {tournament.maxTeams.toLocaleString("fa-IR")}
              {" تیم"}
            </span>
          </div>

          <div
            role="progressbar"
            aria-label="ظرفیت ثبت‌نام تورنمنت"
            aria-valuemin={0}
            aria-valuemax={tournament.maxTeams}
            aria-valuenow={tournament.registeredTeams}
            className="h-2 overflow-hidden rounded-full bg-surface-elevated"
          >
            <div
              style={{ width: `${capacity}%` }}
              className={`h-full rounded-full ${
                isFull ? "bg-success" : "bg-primary"
              }`}
            />
          </div>
        </div>

        {/* Date */}

        <div className="flex items-center gap-2 border-t border-border pt-4 text-xs text-muted">
          <LuCalendarDays className="size-4 shrink-0" />

          {tournament.status === "registration"
            ? `مهلت ثبت‌نام: ${formatDate(tournament.registrationDeadline)}`
            : `شروع: ${formatDate(tournament.startDate)}`}
        </div>

        {/* Actions */}

        <div
          className={`mt-auto grid gap-3 ${
            canRegister ? "grid-cols-2" : "grid-cols-1"
          }`}
        >
          <Link
            href={`/tournaments/${tournament.id}`}
            prefetch={false}
            className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border px-2 text-xs font-medium transition-colors hover:border-primary hover:text-primary"
          >
            {tournament.status === "completed"
              ? "مشاهده نتایج"
              : "مشاهده جزئیات"}

            <LuArrowLeft className="size-4 shrink-0" />
          </Link>

          {canRegister && (
            <Link
              href={`/tournaments/${tournament.id}/register`}
              prefetch={false}
              className="flex min-h-11 items-center justify-center rounded-xl bg-primary px-2 text-xs font-bold text-primary-foreground transition-colors hover:bg-primary-hover"
            >
              ثبت‌نام
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

export default TournamentCard;
