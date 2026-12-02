import {
  LuChartNoAxesColumnIncreasing,
  LuClock,
  LuInfo,
  LuShield,
  LuSwords,
  LuUsers,
} from "react-icons/lu";

import {
  PLAYER_PLAY_TIMES,
  PLAYER_RANKS,
  PLAYER_ROLES,
} from "../../constants/playerFilters";

import ProfilePanel from "./ProfilePanel";

function InformationItem({
  icon: Icon,
  label,
  value,
  color = "text-foreground",
}) {
  return (
    <div className="flex min-w-0 flex-wrap items-center justify-between gap-3 rounded-xl border border-border/50 bg-surface-elevated/60 p-4">
      <div className="flex items-center gap-3 text-sm text-muted">
        <Icon className="size-5 shrink-0" />

        <span>{label}</span>
      </div>

      <strong className={`text-sm font-bold ${color}`}>{value}</strong>
    </div>
  );
}

function ProfileInformation({ profile }) {
  const rank = PLAYER_RANKS.find((item) => item.value === profile.rank)?.label;

  const role = PLAYER_ROLES.find((item) => item.value === profile.role)?.label;

  const playTime = PLAYER_PLAY_TIMES.find(
    (item) => item.value === profile.playTime,
  )?.label;

  return (
    <ProfilePanel title="اطلاعات بازیکن" icon={LuInfo} className="h-full">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <InformationItem
          icon={LuChartNoAxesColumnIncreasing}
          label="ام ام آر (MMR)"
          value={profile.mmr?.toLocaleString("fa-IR") ?? "نامشخص"}
        />

        <InformationItem
          icon={LuShield}
          label="رتبه (Rank)"
          value={rank || "نامشخص"}
        />

        <InformationItem
          icon={LuClock}
          label="زمان بازی"
          value={playTime || "نامشخص"}
        />

        <InformationItem
          icon={LuSwords}
          label="نقش اصلی"
          value={role || "نامشخص"}
        />

        <div className="md:col-span-2">
          <InformationItem
            icon={LuUsers}
            label="وضعیت LFT"
            value={
              profile.isLookingForTeam ? "به دنبال تیم هستم" : "جویای تیم نیستم"
            }
            color={profile.isLookingForTeam ? "text-success" : "text-muted"}
          />
        </div>
      </div>

      <p className="mt-5 text-xs leading-6 text-muted">
        رتبه و MMR توسط بازیکن ثبت شده‌اند و هنوز تأیید نشده‌اند.
      </p>
    </ProfilePanel>
  );
}

export default ProfileInformation;
