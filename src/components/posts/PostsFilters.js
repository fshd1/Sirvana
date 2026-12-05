import { LuRotateCcw, LuSlidersHorizontal } from "react-icons/lu";

import {
  PLAYER_PLAY_TIMES,
  PLAYER_RANKS,
  PLAYER_ROLES,
} from "../../constants/playerFilters";

const filterGroups = [
  {
    name: "rank",
    label: "رنک",
    options: PLAYER_RANKS,
  },
  {
    name: "role",
    label: "نقش بازیکن",
    options: PLAYER_ROLES,
  },
  {
    name: "playTime",
    label: "زمان بازی",
    options: PLAYER_PLAY_TIMES,
  },
];

function PostsFilters({ filters, onChange, onReset }) {
  return (
    <aside
      className="flex h-fit min-w-0 flex-col
    gap-5 rounded-2xl border border-border
    bg-surface p-5"
    >
      <div
        className="flex items-center
      justify-between gap-3"
      >
        <div className="flex items-center gap-2">
          <LuSlidersHorizontal className="size-5 text-primary" />

          <h2 className="font-bold">فیلتر آگهی‌ها</h2>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="flex items-center gap-1
          text-xs text-muted hover:text-primary"
        >
          <LuRotateCcw className="size-4" />
          بازنشانی
        </button>
      </div>

      {filterGroups.map((group) => (
        <div
          key={group.name}
          className="flex flex-col gap-3
          border-t border-border pt-5"
        >
          <label htmlFor={`post-${group.name}`} className="text-sm font-medium">
            {group.label}
          </label>

          <select
            id={`post-${group.name}`}
            value={filters[group.name]}
            onChange={(event) => onChange(group.name, event.target.value)}
            className="h-12 w-full rounded-xl
            border border-border bg-surface-elevated
            px-3 text-sm text-foreground
            focus:border-primary"
          >
            {group.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      ))}
    </aside>
  );
}

export default PostsFilters;
