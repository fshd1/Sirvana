import Link from "next/link";

import {
  LuTrophy,
  LuUsers,
  LuCalendarDays,
  LuCoins,
  LuInfo,
  LuArrowLeft,
} from "react-icons/lu";

import TournamentCountdown from "../TournamentCountdown";

import {
  formatTournamentDate,
  formatTournamentPrice,
  canRegisterTournament,
} from "../../../components/utils/tournament";

function TournamentRegistration({ tournament }) {
  const remainingTeams = Math.max(
    0,
    tournament.maxTeams - tournament.registeredTeams,
  );

  const capacity =
    tournament.maxTeams > 0
      ? Math.min(100, (tournament.registeredTeams / tournament.maxTeams) * 100)
      : 0;

  const canRegister = canRegisterTournament(tournament);

  return (
    <aside className="flex min-w-0 flex-col gap-5 lg:sticky lg:top-24 lg:self-start">
      <section className="flex flex-col gap-5 rounded-2xl border border-border bg-surface p-5">
        <div className="flex items-center gap-3">
          <LuTrophy className="size-6 text-primary" />

          <h2 className="font-bold">ثبت‌نام در مسابقات</h2>
        </div>

        <div className="flex flex-col gap-4 rounded-xl bg-surface-elevated p-4">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="flex items-center gap-2 text-muted">
              <LuUsers className="size-4" />
              ظرفیت باقی‌مانده
            </span>

            <span className="font-bold">
              {remainingTeams.toLocaleString("fa-IR")}
              {" تیم"}
            </span>
          </div>

          <div
            role="progressbar"
            aria-label="ظرفیت ثبت‌نام"
            aria-valuemin={0}
            aria-valuemax={tournament.maxTeams}
            aria-valuenow={tournament.registeredTeams}
            className="h-2 overflow-hidden rounded-full bg-border"
          >
            <div
              style={{ width: `${capacity}%` }}
              className="h-full rounded-full bg-primary"
            />
          </div>
        </div>

        <div className="flex flex-col gap-4 text-xs">
          <div className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-2 text-muted">
              <LuCalendarDays className="size-4" />
              مهلت ثبت‌نام
            </span>

            <span className="font-medium">
              {formatTournamentDate(tournament.registrationDeadline)}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-2 text-muted">
              <LuCoins className="size-4" />
              هزینه ورود
            </span>

            <span className="font-bold">
              {formatTournamentPrice(tournament.entryFee)}
            </span>
          </div>
        </div>

        {canRegister ? (
          <Link
            href={`/tournaments/${tournament.id}/register`}
            prefetch={false}
            className="flex min-h-12 items-center justify-center gap-3 rounded-xl bg-primary px-4 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            ثبت‌نام تیم در تورنمنت
            <LuArrowLeft className="size-5" />
          </Link>
        ) : (
          <button
            type="button"
            disabled
            className="min-h-12 cursor-not-allowed rounded-xl bg-surface-elevated px-4 text-sm text-muted"
          >
            {tournament.status === "upcoming"
              ? "ثبت‌نام هنوز آغاز نشده"
              : tournament.status === "registration"
                ? "ظرفیت تکمیل شده"
                : "ثبت‌نام بسته شده است"}
          </button>
        )}

        <div className="flex items-start gap-2 text-xs leading-7 text-muted">
          <LuInfo className="mt-1 size-4 shrink-0" />
          ثبت‌نام تیم در مسابقات توسط مالک تیم انجام می‌شود.
        </div>
      </section>

      {["registration", "upcoming"].includes(tournament.status) && (
        <section className="rounded-2xl border border-border bg-[#151925] p-5">
          <TournamentCountdown targetDate={tournament.startDate} />
        </section>
      )}
    </aside>
  );
}

export default TournamentRegistration;
