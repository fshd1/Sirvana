import { LuCheck, LuLock, LuMinus, LuUsers } from "react-icons/lu";

import PlayerProfileCard from "./PlayerProfileCard";

function PlayerTeamStatus({ isLookingForTeam }) {
  return (
    <PlayerProfileCard title="وضعیت تیم‌یابی" icon={LuUsers}>
      <div
        className={`flex items-center gap-3 rounded-xl border p-4 ${
          isLookingForTeam
            ? "border-success/30 bg-success/10 text-success"
            : "border-border bg-surface-elevated text-muted"
        }`}
      >
        {isLookingForTeam ? (
          <LuCheck className="size-5 shrink-0" />
        ) : (
          <LuMinus className="size-5 shrink-0" />
        )}

        <span className="text-sm font-bold">
          {isLookingForTeam ? "جویای تیم" : "در حال حاضر جویای تیم نیست"}
        </span>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-border bg-surface-elevated/50 p-3">
        <LuLock className="mt-1 size-4 shrink-0 text-muted" />

        <p className="text-xs leading-6 text-muted">
          اطلاعات ارتباطی بازیکن پس از پذیرش درخواست همکاری و با رضایت او در
          دسترس شما قرار می‌گیرد.
        </p>
      </div>
    </PlayerProfileCard>
  );
}

export default PlayerTeamStatus;
