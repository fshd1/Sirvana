import { LuRotateCcw, LuSlidersHorizontal } from "react-icons/lu";

import { PLAYER_RANKS } from "../../constants/playerFilters";

function TeamsFilters({ filters, onChange, onReset }) {
  return (
    <aside className="flex min-w-0 flex-col gap-5 rounded-2xl border border-border bg-surface p-4">
      <div className="flex items-center justify-between border-b border-border pb-4">
        <h2 className="flex items-center gap-2 text-sm font-bold">
          <LuSlidersHorizontal className="size-5 text-primary" />
          فیلتر تیم‌ها
        </h2>

        <button
          type="button"
          onClick={onReset}
          className="flex items-center gap-1 text-xs text-muted transition-colors hover:text-primary"
        >
          <LuRotateCcw className="size-4" />
          پاک کردن
        </button>
      </div>

      {/* Rank Filter */}

      <div className="flex flex-col gap-3">
        <label htmlFor="team-rank" className="text-sm font-medium">
          میانگین رنک
        </label>

        <select
          id="team-rank"
          value={filters.rank}
          onChange={(event) => onChange("rank", event.target.value)}
          className="h-12 w-full rounded-xl border border-border bg-surface-elevated px-3 text-sm text-foreground outline-none focus:border-primary"
        >
          {PLAYER_RANKS.map((rank) => (
            <option key={rank.value} value={rank.value}>
              {rank.label}
            </option>
          ))}
        </select>
      </div>

      {/* Recruitment Filter */}

      <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border bg-surface-elevated/30 p-3">
        <input
          type="checkbox"
          checked={filters.isRecruiting}
          onChange={(event) => onChange("isRecruiting", event.target.checked)}
          className="mt-1 size-4 shrink-0 accent-primary"
        />

        <span className="flex flex-col gap-2">
          <span className="text-sm font-medium">در حال جذب بازیکن</span>

          <span className="text-xs leading-6 text-muted">
            فقط تیم‌هایی که به دنبال بازیکن هستند.
          </span>
        </span>
      </label>
    </aside>
  );
}

export default TeamsFilters;
