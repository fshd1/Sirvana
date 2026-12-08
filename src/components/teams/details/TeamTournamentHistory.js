import { LuTrophy, LuCalendarDays } from "react-icons/lu";

import ProfilePanel from "../../profile/ProfilePanel";

function TeamTournamentHistory({ tournaments = [] }) {
  return (
    <ProfilePanel title="سوابق تورنمنت‌ها" icon={LuTrophy}>
      {tournaments.length > 0 ? (
        <div className="flex flex-col gap-3">
          {tournaments.map((tournament) => (
            <article
              key={tournament.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-surface-elevated/30 p-4"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-warning/10 text-warning">
                  <LuTrophy className="size-5" />
                </div>

                <div className="flex min-w-0 flex-col gap-2">
                  <h3 className="wrap-break-word text-sm font-bold">
                    {tournament.name}
                  </h3>

                  <span className="flex items-center gap-2 text-xs text-muted">
                    <LuCalendarDays className="size-4" />
                    {tournament.date}
                  </span>
                </div>
              </div>

              <span className="rounded-lg bg-warning/10 px-3 py-2 text-xs text-warning">
                {tournament.result}
              </span>
            </article>
          ))}
        </div>
      ) : (
        <div className="flex min-h-52 flex-col items-center justify-center gap-4 text-center">
          <div className="flex size-16 items-center justify-center rounded-2xl bg-warning/10 text-warning">
            <LuTrophy className="size-8" />
          </div>

          <h3 className="text-sm font-bold">هنوز سابقه‌ای ثبت نشده است</h3>

          <p className="max-w-sm text-xs leading-7 text-muted">
            سوابق حضور تیم در تورنمنت‌ها و افتخارات کسب‌شده در این بخش نمایش
            داده خواهند شد.
          </p>
        </div>
      )}
    </ProfilePanel>
  );
}

export default TeamTournamentHistory;
