import { LuGamepad2, LuCrown, LuInfo } from "react-icons/lu";

import ProfilePanel from "../../profile/ProfilePanel";

import { TEAM_POSITIONS } from "../../../constants/TeamPositions";

import { PLAYER_PLAY_TIMES } from "../../../constants/playerFilters";

const playTimes = PLAYER_PLAY_TIMES.filter((item) => item.value !== "all");

function TeamGamingInformation({ form, founder, onChange, isEdit }) {
  return (
    <ProfilePanel title="اطلاعات گیمینگ" icon={LuGamepad2}>
      <div className="flex flex-col gap-6">
        {/* Founder */}

        {!isEdit && (
          <div className="flex items-center gap-4 rounded-xl border border-warning/20 bg-warning/5 p-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-warning/10 text-warning">
              <LuCrown className="size-6" />
            </div>

            <div className="flex min-w-0 flex-col gap-2">
              <span className="truncate text-sm font-bold">
                {founder.username}
              </span>

              <span className="text-xs text-warning">سازنده و مالک تیم</span>
            </div>
          </div>
        )}

        {/* Founder Role */}

        {!isEdit && (
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-medium">نقش شما در ترکیب اصلی تیم</h3>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {TEAM_POSITIONS.map((position) => {
                const isActive = form.founderRole === position.role;

                return (
                  <button
                    key={position.role}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => onChange("founderRole", position.role)}
                    className={`flex min-w-0 flex-col items-center justify-center gap-3 rounded-xl border p-4 transition-colors ${
                      isActive
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border bg-surface-elevated/30 text-muted hover:border-primary/40"
                    }`}
                  >
                    <span
                      dir="ltr"
                      className="rounded-md bg-primary/10 px-2 py-1 text-xs font-bold text-primary"
                    >
                      POS {position.position}
                    </span>

                    <span className="text-xs font-medium sm:text-sm">
                      {position.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Play Time */}

        <div className="flex flex-col gap-3">
          <label htmlFor="team-play-time" className="text-sm font-medium">
            زمان تمرین تیم
          </label>

          <select
            id="team-play-time"
            value={form.playTime}
            onChange={(event) => onChange("playTime", event.target.value)}
            className="h-12 w-full rounded-xl border border-border bg-surface-elevated px-4 text-sm text-foreground outline-none focus:border-primary"
            required
          >
            <option value="">انتخاب زمان تمرین</option>

            {playTimes.map((time) => (
              <option key={time.value} value={time.value}>
                {time.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-start gap-3 rounded-xl border border-info/20 bg-info/5 p-4">
          <LuInfo className="mt-1 size-4 shrink-0 text-info" />

          <p className="text-xs leading-7 text-muted">
            میانگین رنک و MMR تیم در نسخه نهایی بر اساس اطلاعات اعضای ترکیب اصلی
            محاسبه خواهد شد.
          </p>
        </div>
      </div>
    </ProfilePanel>
  );
}

export default TeamGamingInformation;
