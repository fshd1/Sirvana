"use client";

import {
  LuChartNoAxesColumnIncreasing,
  LuClock,
  LuMoon,
  LuShield,
  LuSwords,
} from "react-icons/lu";

import {
  PLAYER_PLAY_TIMES,
  PLAYER_RANKS,
  PLAYER_ROLES,
} from "../../constants/playerFilters";

function StatItem({ icon: Icon, label, value, color, unverified }) {
  return (
    <div className="flex min-w-0 items-center justify-center gap-3 p-3 lg:border-l lg:border-border">
      <Icon
        className={`size-7 shrink-0 md:size-9 ${color}`}
        aria-hidden="true"
      />

      <div className="flex min-w-0 flex-col gap-1">
        <strong className="text-base font-bold md:text-xl">{value}</strong>

        <span className="text-xs text-muted">{label}</span>

        {unverified && (
          <span className="text-[10px] text-warning">تأیید نشده</span>
        )}
      </div>
    </div>
  );
}

function ProfileStats({ profile, onToggleLFT }) {
  const rank = PLAYER_RANKS.find((item) => item.value === profile.rank)?.label;

  const role = PLAYER_ROLES.find((item) => item.value === profile.role)?.label;

  const playTime = PLAYER_PLAY_TIMES.find(
    (item) => item.value === profile.playTime,
  )?.label;

  return (
    <section className="grid min-w-0 grid-cols-2 gap-3 rounded-2xl border border-border bg-surface/90 p-3 backdrop-blur-md sm:p-4 lg:grid-cols-[repeat(4,minmax(0,1fr))_minmax(0,1.6fr)]">
      <StatItem
        icon={LuShield}
        label="رتبه فعلی"
        value={rank || "نامشخص"}
        color="text-purple-400"
        unverified
      />

      <StatItem
        icon={LuChartNoAxesColumnIncreasing}
        label="MMR"
        value={profile.mmr?.toLocaleString("fa-IR") ?? "نامشخص"}
        color="text-primary"
        unverified
      />

      <StatItem
        icon={LuSwords}
        label="نقش اصلی"
        value={role || "نامشخص"}
        color="text-sky-400"
      />

      <StatItem
        icon={profile.playTime === "night" ? LuMoon : LuClock}
        label="زمان بازی"
        value={playTime || "نامشخص"}
        color="text-indigo-400"
      />

      <div
        className={`col-span-2 flex items-center justify-between gap-3 rounded-xl border p-4 transition-colors lg:col-span-1 ${
          profile.isLookingForTeam
            ? "border-success/50 bg-success/5"
            : "border-border bg-surface-elevated"
        }`}
      >
        <div className="flex flex-col gap-2">
          <span className="text-sm font-bold">به دنبال تیم هستم</span>

          <span className="text-[11px] leading-5 text-muted">
            نمایش وضعیت تیم‌یابی (LFT)
          </span>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={profile.isLookingForTeam}
          aria-label="وضعیت جستجوی تیم"
          onClick={onToggleLFT}
          className={`relative h-7 w-13 shrink-0 rounded-full transition-colors ${
            profile.isLookingForTeam ? "bg-success" : "bg-muted/40"
          }`}
        >
          <span
            className={`absolute top-1 right-1 size-5 rounded-full bg-white shadow transition-transform ${
              profile.isLookingForTeam ? "translate-x-0" : "-translate-x-6"
            }`}
          />
        </button>
      </div>
    </section>
  );
}

export default ProfileStats;
