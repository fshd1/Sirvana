"use client";

import { useId } from "react";

import {
  LuFilter,
  LuRotateCcw,
  LuSlidersHorizontal,
  LuX,
} from "react-icons/lu";

import {
  PLAYER_PLAY_TIMES,
  PLAYER_RANKS,
  PLAYER_ROLES,
} from "../../constants/playerFilters";

function FilterOption({ selected, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`min-h-11 rounded-xl border px-2 py-2
      text-xs font-medium transition-colors
      ${
        selected
          ? "border-primary bg-primary/15 text-primary"
          : "border-border bg-surface-elevated/50 text-muted hover:border-primary/50"
      }`}
    >
      {children}
    </button>
  );
}

function PlayersFilters({ filters, onChange, onReset, onApply, onClose }) {
  const rankId = useId();

  return (
    <aside className="flex w-full min-w-0 flex-col gap-6 rounded-2xl border border-border bg-surface p-4 xl:p-5">
      <div className="flex items-center justify-between border-b border-border pb-4">
        <div className="flex items-center gap-2">
          <LuSlidersHorizontal
            className="size-5 text-primary"
            aria-hidden="true"
          />

          <h2 className="font-bold text-foreground">فیلتر جستجو</h2>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن فیلترها"
            className="flex size-10 items-center justify-center rounded-lg hover:bg-surface-elevated"
          >
            <LuX className="size-5" />
          </button>
        )}
      </div>

      <fieldset className="flex min-w-0 flex-col gap-3">
        <legend className="mb-3 text-sm font-bold">نقش بازیکن</legend>

        <div className="grid grid-cols-2 gap-2">
          {PLAYER_ROLES.map((role) => (
            <FilterOption
              key={role.value}
              selected={filters.role === role.value}
              onClick={() => onChange("role", role.value)}
            >
              {role.label}
            </FilterOption>
          ))}
        </div>
      </fieldset>

      <div className="h-px bg-border" />

      <div className="flex flex-col gap-3">
        <label htmlFor={rankId} className="text-sm font-bold">
          رتبه بازیکن
        </label>

        <select
          id={rankId}
          value={filters.rank}
          onChange={(event) => onChange("rank", event.target.value)}
          className="h-11 w-full rounded-xl border border-border bg-surface-elevated px-3 text-sm text-foreground"
        >
          {PLAYER_RANKS.map((rank) => (
            <option key={rank.value} value={rank.value}>
              {rank.label}
            </option>
          ))}
        </select>
      </div>

      <div className="h-px bg-border" />

      <fieldset className="flex min-w-0 flex-col gap-3">
        <legend className="mb-3 text-sm font-bold">زمان بازی</legend>

        <div className="grid grid-cols-3 gap-2">
          {PLAYER_PLAY_TIMES.map((time) => (
            <FilterOption
              key={time.value}
              selected={filters.playTime === time.value}
              onClick={() => onChange("playTime", time.value)}
            >
              {time.label}
            </FilterOption>
          ))}
        </div>
      </fieldset>

      <div className="h-px bg-border" />

      <div className="flex flex-col gap-4">
        <h3 className="text-sm font-bold">سایر فیلترها</h3>

        <label className="flex cursor-pointer items-center gap-3 text-sm text-muted">
          <input
            type="checkbox"
            checked={filters.isLookingForTeam}
            onChange={(event) =>
              onChange("isLookingForTeam", event.target.checked)
            }
            className="size-4 shrink-0 accent-primary"
          />
          فقط بازیکنان جویای تیم
        </label>
      </div>

      <div className="flex flex-col gap-3">
        <button
          type="button"
          onClick={onApply}
          className="flex h-11 items-center justify-center gap-2 rounded-xl bg-primary font-medium text-white transition-colors hover:bg-primary-hover"
        >
          <LuFilter className="size-4" aria-hidden="true" />
          اعمال فیلترها
        </button>

        <button
          type="button"
          onClick={onReset}
          className="flex h-11 items-center justify-center gap-2 rounded-xl border border-primary text-sm font-medium text-primary transition-colors hover:bg-primary/10"
        >
          <LuRotateCcw className="size-4" aria-hidden="true" />
          پاک کردن فیلترها
        </button>
      </div>
    </aside>
  );
}

export default PlayersFilters;
