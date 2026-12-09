import {
  LuSettings,
  LuUsers,
  LuWifi,
  LuMapPin,
  LuGitFork,
} from "react-icons/lu";

import ProfilePanel from "../../profile/ProfilePanel";

import { TOURNAMENT_FORMATS } from "../../../constants/tournaments";

import { TOURNAMENT_TEAM_CAPACITIES } from "../../../constants/tournamentForm";

const formatDescriptions = {
  single_elimination: "تک‌حذفی",
  double_elimination: "دوحذفی",
  round_robin: "دوره‌ای",
};

function TournamentSettings({ values, errors, onChange, isEdit }) {
  return (
    <ProfilePanel title="تنظیمات مسابقات" icon={LuSettings}>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <h3 className="text-sm font-bold">فرمت مسابقات</h3>

          <div className="grid gap-3 sm:grid-cols-3">
            {TOURNAMENT_FORMATS.map((format) => {
              const isActive = values.format === format.value;

              return (
                <button
                  key={format.value}
                  type="button"
                  disabled={isEdit}
                  aria-pressed={isActive}
                  onClick={() => onChange("format", format.value)}
                  className={`flex flex-col items-center gap-3 rounded-xl border p-4 text-center disabled:cursor-not-allowed disabled:opacity-60 ${
                    isActive
                      ? "border-primary bg-primary/5 text-primary"
                      : "border-border text-muted hover:border-primary/40"
                  }`}
                >
                  <LuGitFork className="size-7" />

                  <span className="text-xs font-bold">{format.label}</span>

                  <span className="text-xs">
                    {formatDescriptions[format.value]}
                  </span>
                </button>
              );
            })}
          </div>

          {errors.format && (
            <p className="text-xs text-danger">{errors.format}</p>
          )}
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="flex items-center gap-2 text-sm font-bold">
            <LuUsers className="size-5 text-muted" />
            ظرفیت تیم‌ها
          </h3>

          <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
            {TOURNAMENT_TEAM_CAPACITIES.map((capacity) => (
              <button
                key={capacity}
                type="button"
                disabled={isEdit}
                aria-pressed={Number(values.maxTeams) === capacity}
                onClick={() => onChange("maxTeams", String(capacity))}
                className={`flex flex-col items-center gap-2 rounded-xl border p-3 disabled:cursor-not-allowed disabled:opacity-60 ${
                  Number(values.maxTeams) === capacity
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-surface-elevated/30 text-muted"
                }`}
              >
                <span className="text-lg font-black">
                  {capacity.toLocaleString("fa-IR")}
                </span>

                <span className="text-xs">تیم</span>
              </button>
            ))}
          </div>

          {errors.maxTeams && (
            <p className="text-xs text-danger">{errors.maxTeams}</p>
          )}
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-sm font-bold">نوع برگزاری</h3>

          <div className="grid grid-cols-2 gap-3">
            {[
              { value: true, label: "آنلاین", icon: LuWifi },
              { value: false, label: "حضوری", icon: LuMapPin },
            ].map(({ value, label, icon: Icon }) => (
              <button
                key={label}
                type="button"
                aria-pressed={values.isOnline === value}
                onClick={() => onChange("isOnline", value)}
                className={`flex items-center justify-center gap-3 rounded-xl border p-4 text-sm ${
                  values.isOnline === value
                    ? "border-primary bg-primary/5 text-primary"
                    : "border-border text-muted"
                }`}
              >
                <Icon className="size-5" />
                {label}
              </button>
            ))}
          </div>
        </div>

        {isEdit && (
          <p className="text-xs leading-7 text-muted">
            تغییر فرمت و ظرفیت تورنمنت در حالت ویرایش فعلاً غیرفعال است.
          </p>
        )}
      </div>
    </ProfilePanel>
  );
}

export default TournamentSettings;
