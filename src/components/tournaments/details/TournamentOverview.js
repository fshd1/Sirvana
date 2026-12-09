import { LuInfo, LuCalendarDays, LuSwords, LuCoins } from "react-icons/lu";

import ProfilePanel from "../../profile/ProfilePanel";

import { TOURNAMENT_FORMATS } from "../../../constants/tournaments";

import {
  formatTournamentDate,
  formatTournamentPrice,
} from "../../../components/utils/tournament";

function TournamentOverview({ tournament, details }) {
  const format = TOURNAMENT_FORMATS.find(
    (item) => item.value === tournament.format,
  );

  return (
    <div className="flex flex-col gap-5">
      <ProfilePanel title="درباره تورنمنت" icon={LuInfo}>
        <p className="text-sm leading-9 text-muted">
          {details.fullDescription || tournament.description}
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="flex items-center gap-3 rounded-xl bg-surface-elevated p-4">
            <LuSwords className="size-6 shrink-0 text-primary" />

            <div className="flex flex-col gap-2">
              <span className="text-xs text-muted">فرمت مسابقات</span>

              <span className="text-sm font-bold">
                {format?.label || "اعلام نشده"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl bg-surface-elevated p-4">
            <LuCoins className="size-6 shrink-0 text-success" />

            <div className="flex flex-col gap-2">
              <span className="text-xs text-muted">هزینه ورود</span>

              <span className="text-sm font-bold">
                {formatTournamentPrice(tournament.entryFee)}
              </span>
            </div>
          </div>
        </div>
      </ProfilePanel>

      <ProfilePanel title="زمان‌بندی مسابقات" icon={LuCalendarDays}>
        {details.schedule?.length ? (
          <div className="flex flex-col gap-6">
            {details.schedule.map((item, index) => (
              <div key={item.id} className="relative flex items-center gap-4">
                {index < details.schedule.length - 1 && (
                  <div className="absolute inset-s-4 top-8 h-full w-px bg-border" />
                )}

                <div className="z-10 flex size-8 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-surface text-xs font-bold text-primary">
                  {(index + 1).toLocaleString("fa-IR")}
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-sm font-bold">{item.title}</span>

                  <span className="text-xs text-muted">
                    {formatTournamentDate(item.date)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted">
            زمان‌بندی کامل هنوز منتشر نشده است.
          </p>
        )}
      </ProfilePanel>
    </div>
  );
}

export default TournamentOverview;
