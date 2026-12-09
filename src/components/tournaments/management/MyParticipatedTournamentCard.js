import Image from "next/image";
import Link from "next/link";

import {
  LuShield,
  LuTrophy,
  LuCalendarDays,
  LuClock,
  LuCircleCheck,
  LuCircleX,
  LuArrowLeft,
} from "react-icons/lu";

import { TOURNAMENT_STATUS_CONFIG } from "../../../constants/tournaments";

import {
  formatTournamentDate,
  formatTournamentPrice,
} from "../../../utils/tournament";

const registrationStatusConfig = {
  pending: {
    label: "در انتظار بررسی",
    description: "درخواست شما توسط برگزارکننده بررسی خواهد شد.",
    icon: LuClock,
    className: "border-warning/20 bg-warning/5 text-warning",
  },

  approved: {
    label: "ثبت‌نام تأیید شده",
    description: "حضور تیم شما در مسابقات تأیید شده است.",
    icon: LuCircleCheck,
    className: "border-success/20 bg-success/5 text-success",
  },

  rejected: {
    label: "درخواست رد شده",
    description: "درخواست ثبت‌نام تیم شما پذیرفته نشده است.",
    icon: LuCircleX,
    className: "border-danger/20 bg-danger/5 text-danger",
  },

  cancelled: {
    label: "ثبت‌نام لغو شده",
    description: "درخواست ثبت‌نام تیم لغو شده است.",
    icon: LuCircleX,
    className: "border-border bg-surface-elevated text-muted",
  },
};

function MyParticipatedTournamentCard({ tournament }) {
  const status = TOURNAMENT_STATUS_CONFIG[tournament.status];

  const registration = registrationStatusConfig[
    tournament.registrationStatus
  ] ?? {
    label: "وضعیت نامشخص",
    description: "وضعیت درخواست هنوز مشخص نشده است.",
    icon: LuClock,
    className: "border-border bg-surface-elevated text-muted",
  };

  const RegistrationIcon = registration.icon;

  const team = tournament.team;

  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-surface">
      <div className="relative isolate h-44 overflow-hidden bg-surface-elevated">
        {tournament.image && (
          <Image
            src={tournament.image}
            alt={tournament.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="-z-10 object-cover"
          />
        )}

        <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/90 to-black/20" />

        <div className="absolute inset-s-4 top-4 rounded-lg bg-black/70 px-3 py-2 text-xs text-white backdrop-blur-md">
          شرکت‌کننده
        </div>

        <h2 className="absolute inset-x-4 bottom-4 text-lg font-black text-white">
          {tournament.title}
        </h2>
      </div>

      <div className="flex flex-1 flex-col gap-5 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span
            className={`rounded-lg px-3 py-2 text-xs ${
              status?.className ?? "bg-surface-elevated text-muted"
            }`}
          >
            {status?.label || tournament.status}
          </span>

          <span className="text-xs text-muted">{tournament.organizer}</span>
        </div>

        <div className="flex min-w-0 items-center gap-4 rounded-xl border border-border bg-surface-elevated/30 p-4">
          <div className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-surface-elevated">
            {team.logo ? (
              <Image
                src={team.logo}
                alt={team.name}
                fill
                sizes="48px"
                className="object-cover"
              />
            ) : (
              <LuShield className="size-6 text-primary" />
            )}
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <span className="text-xs text-muted">تیم شرکت‌کننده</span>

            <Link
              href={`/teams/${team.id}`}
              className="truncate text-sm font-bold hover:text-primary"
            >
              {team.name}
            </Link>
          </div>
        </div>

        <div
          className={`flex items-start gap-3 rounded-xl border p-4 ${registration.className}`}
        >
          <RegistrationIcon className="mt-1 size-5 shrink-0" />

          <div className="flex flex-col gap-2">
            <span className="text-sm font-bold">{registration.label}</span>

            <p className="text-xs leading-7 text-muted">
              {registration.description}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="flex items-center gap-2 text-muted">
              <LuTrophy className="size-5 text-warning" />
              مجموع جوایز
            </span>

            <span className="font-bold text-warning">
              {formatTournamentPrice(tournament.prizePool)}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="flex items-center gap-2 text-muted">
              <LuCalendarDays className="size-5" />
              شروع مسابقات
            </span>

            <span className="font-medium">
              {formatTournamentDate(tournament.startDate)}
            </span>
          </div>
        </div>

        <div className="mt-auto border-t border-border pt-5">
          <Link
            href={`/tournaments/${tournament.id}`}
            className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-primary/30 text-sm font-bold text-primary hover:bg-primary/5"
          >
            {tournament.status === "completed"
              ? "مشاهده نتایج"
              : "مشاهده جزئیات تورنمنت"}

            <LuArrowLeft className="size-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default MyParticipatedTournamentCard;
