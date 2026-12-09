import { LuArrowDownUp, LuSearch } from "react-icons/lu";

import {
  TOURNAMENT_SORT_OPTIONS,
  TOURNAMENT_STATUSES,
} from "../../constants/tournaments";

function TournamentFilters({
  tournaments,
  activeStatus,
  onStatusChange,
  search,
  onSearchChange,
  sort,
  onSortChange,
}) {
  return (
    <div className="flex min-w-0 flex-col gap-5">
      {/* Status Tabs */}

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:flex lg:flex-wrap">
        {TOURNAMENT_STATUSES.map((status) => {
          const isActive = activeStatus === status.value;

          const count =
            status.value === "all"
              ? tournaments.length
              : tournaments.filter(
                  (tournament) => tournament.status === status.value,
                ).length;

          return (
            <button
              key={status.value}
              type="button"
              aria-pressed={isActive}
              onClick={() => onStatusChange(status.value)}
              className={`flex min-h-11 items-center justify-center gap-2 rounded-xl border px-3 text-xs font-medium transition-colors sm:px-4 sm:text-sm ${
                isActive
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border bg-surface text-muted hover:border-primary/40"
              }`}
            >
              {status.label}

              <span className="rounded-md bg-surface-elevated px-2 py-1 text-xs">
                {count.toLocaleString("fa-IR")}
              </span>
            </button>
          );
        })}
      </div>

      {/* Search And Sort */}

      <div className="flex min-w-0 flex-col gap-3 sm:flex-row">
        <div className="relative min-w-0 flex-1">
          <LuSearch className="pointer-events-none absolute inset-s-4 top-1/2 size-5 -translate-y-1/2 text-muted" />

          <input
            type="search"
            aria-label="جستجوی تورنمنت"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="جستجوی نام تورنمنت یا برگزارکننده..."
            className="h-12 w-full rounded-xl border border-border bg-surface ps-12 pe-4 text-sm outline-none focus:border-primary"
          />
        </div>

        <div className="relative sm:w-52">
          <LuArrowDownUp className="pointer-events-none absolute inset-s-4 top-1/2 size-4 -translate-y-1/2 text-muted" />

          <select
            aria-label="مرتب‌سازی تورنمنت‌ها"
            value={sort}
            onChange={(event) => onSortChange(event.target.value)}
            className="h-12 w-full rounded-xl border border-border bg-surface ps-11 pe-3 text-sm outline-none focus:border-primary"
          >
            {TOURNAMENT_SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

export default TournamentFilters;
