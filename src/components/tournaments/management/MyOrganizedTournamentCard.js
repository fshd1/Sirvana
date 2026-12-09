import Image from "next/image";
import Link from "next/link";

import {
  LuTrophy,
  LuUsers,
  LuCalendarDays,
  LuSettings,
  LuPencil,
  LuEye,
  LuClipboardList,
} from "react-icons/lu";

import { TOURNAMENT_STATUS_CONFIG } from "../../../constants/tournaments";

import {
  formatTournamentDate,
  formatTournamentPrice,
} from "../../../utils/tournament";

function MyOrganizedTournamentCard({ tournament }) {
  const status = TOURNAMENT_STATUS_CONFIG[tournament.status];

  const capacityPercent =
    tournament.maxTeams > 0
      ? Math.min(100, (tournament.registeredTeams / tournament.maxTeams) * 100)
      : 0;

  const canEdit = ["registration", "upcoming"].includes(tournament.status);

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

        <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/90 via-black/20 to-black/20" />

        <div className="absolute inset-s-4 top-4 rounded-lg bg-black/70 px-3 py-2 text-xs font-medium text-white backdrop-blur-md">
          برگزارکننده
        </div>

        <h2 className="absolute inset-x-4 bottom-4 text-lg font-black text-white">
          {tournament.title}
        </h2>
      </div>

      <div className="flex flex-1 flex-col gap-5 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span
            className={`rounded-lg px-3 py-2 text-xs font-medium ${
              status?.className ?? "bg-surface-elevated text-muted"
            }`}
          >
            {status?.label || tournament.status}
          </span>

          <span className="text-xs text-muted">Dota 2 • 5vs5</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="flex min-w-0 flex-col gap-3 rounded-xl bg-surface-elevated/50 p-4">
            <LuTrophy className="size-5 text-warning" />

            <span className="text-xs text-muted">مجموع جوایز</span>

            <span className="text-xs font-black text-warning sm:text-sm">
              {formatTournamentPrice(tournament.prizePool)}
            </span>
          </div>

          <div className="flex min-w-0 flex-col gap-3 rounded-xl bg-surface-elevated/50 p-4">
            <LuUsers className="size-5 text-primary" />

            <span className="text-xs text-muted">تیم‌های ثبت‌نام‌شده</span>

            <span className="text-sm font-black">
              {tournament.registeredTeams.toLocaleString("fa-IR")}
              {" / "}
              {tournament.maxTeams.toLocaleString("fa-IR")}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex justify-between gap-2 text-xs">
            <span className="text-muted">ظرفیت تکمیل‌شده</span>

            <span className="font-bold">
              {Math.round(capacityPercent).toLocaleString("fa-IR")}٪
            </span>
          </div>

          <div
            role="progressbar"
            aria-label="ظرفیت تکمیل‌شده"
            aria-valuenow={Math.round(capacityPercent)}
            aria-valuemin={0}
            aria-valuemax={100}
            className="h-2 overflow-hidden rounded-full bg-surface-elevated"
          >
            <div
              className="h-full rounded-full bg-primary"
              style={{ width: `${capacityPercent}%` }}
            />
          </div>
        </div>

        {tournament.pendingRequests > 0 && (
          <div className="flex items-center gap-3 rounded-xl border border-warning/20 bg-warning/5 p-4">
            <LuClipboardList className="size-5 shrink-0 text-warning" />

            <span className="text-xs leading-7 text-warning">
              {tournament.pendingRequests.toLocaleString("fa-IR")}
              {" درخواست ثبت‌نام در انتظار بررسی"}
            </span>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
          <LuCalendarDays className="size-4 shrink-0" />
          شروع مسابقات:
          <span className="font-medium text-foreground">
            {formatTournamentDate(tournament.startDate)}
          </span>
        </div>

        <div className="mt-auto flex flex-col gap-3 border-t border-border pt-5">
          <Link
            href={`/profile/tournaments/${tournament.id}`}
            className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-bold text-primary-foreground hover:bg-primary-hover"
          >
            <LuSettings className="size-5" />
            مدیریت تورنمنت
          </Link>

          <div className="grid grid-cols-2 gap-3">
            <Link
              href={`/tournaments/${tournament.id}`}
              className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border text-xs hover:border-primary"
            >
              <LuEye className="size-4" />
              مشاهده
            </Link>

            {canEdit ? (
              <Link
                href={`/tournaments/${tournament.id}/edit`}
                className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border text-xs hover:border-primary"
              >
                <LuPencil className="size-4" />
                ویرایش
              </Link>
            ) : (
              <button
                type="button"
                disabled
                className="flex min-h-11 cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-border text-xs text-muted opacity-50"
              >
                <LuPencil className="size-4" />
                ویرایش
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default MyOrganizedTournamentCard;
