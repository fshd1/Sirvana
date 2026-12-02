import {
  LuClock,
  LuMoon,
  LuRepeat,
  LuSun,
  LuSunrise,
  LuSunset,
} from "react-icons/lu";

import { PLAYER_PLAY_TIMES } from "../../../constants/playerFilters";

import PlayerProfileCard from "./PlayerProfileCard";

const timeIcons = {
  morning: LuSunrise,
  afternoon: LuSun,
  evening: LuSunset,
  night: LuMoon,
  flexible: LuRepeat,
};

function PlayerAvailability({ playTime }) {
  const Icon = timeIcons[playTime] || LuClock;

  const label = PLAYER_PLAY_TIMES.find(
    (item) => item.value === playTime,
  )?.label;

  return (
    <PlayerProfileCard title="زمان بازی" icon={LuClock}>
      <div className="flex items-center gap-4 rounded-xl border border-border bg-surface-elevated/50 p-4">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
          <Icon className="size-6 text-primary" />
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-xs text-muted">زمان ترجیحی بازی</span>

          <strong className="text-sm font-bold">{label || "مشخص نشده"}</strong>
        </div>
      </div>
    </PlayerProfileCard>
  );
}

export default PlayerAvailability;
