"use client";

import {
  LuLayoutGrid,
  LuList,
  LuSearch,
  LuSlidersHorizontal,
} from "react-icons/lu";

import { PLAYER_SORT_OPTIONS } from "../../constants/playerFilters";

function PlayersToolbar({
  search,
  onSearchChange,
  sort,
  onSortChange,
  view,
  onViewChange,
  total,
  onOpenFilters,
}) {
  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex h-11 min-w-0 flex-1 items-center gap-3 rounded-xl border border-border bg-surface px-3 focus-within:border-primary">
          <LuSearch className="size-5 shrink-0 text-muted" aria-hidden="true" />

          <input
            type="search"
            aria-label="جستجوی بازیکنان"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="جستجو در بازیکنان..."
            className="w-full min-w-0 bg-transparent text-base md:text-sm outline-none focus-visible:outline-none placeholder:text-muted"
          />
        </div>

        <button
          type="button"
          onClick={onOpenFilters}
          className="flex h-11 items-center justify-center gap-2 rounded-xl border border-primary px-5 text-sm font-medium text-primary transition-colors hover:bg-primary/10 lg:hidden"
        >
          <LuSlidersHorizontal className="size-5" aria-hidden="true" />
          فیلترها
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted">
          <span className="font-bold text-foreground">
            {total.toLocaleString("fa-IR")}
          </span>{" "}
          بازیکن پیدا شد
        </p>

        <div className="flex items-center gap-3">
          <select
            aria-label="مرتب‌سازی بازیکنان"
            value={sort}
            onChange={(event) => onSortChange(event.target.value)}
            className="h-10 rounded-xl border border-border bg-surface px-3 text-xs sm:text-sm"
          >
            {PLAYER_SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <div className="hidden items-center gap-1 rounded-xl border border-border bg-surface p-1 sm:flex">
            <button
              type="button"
              onClick={() => onViewChange("grid")}
              aria-label="نمایش شبکه‌ای"
              aria-pressed={view === "grid"}
              className={`flex size-8 items-center justify-center rounded-lg transition-colors ${
                view === "grid"
                  ? "bg-primary/15 text-primary"
                  : "text-muted hover:text-foreground"
              }`}
            >
              <LuLayoutGrid className="size-4" />
            </button>

            <button
              type="button"
              onClick={() => onViewChange("list")}
              aria-label="نمایش لیستی"
              aria-pressed={view === "list"}
              className={`flex size-8 items-center justify-center rounded-lg transition-colors ${
                view === "list"
                  ? "bg-primary/15 text-primary"
                  : "text-muted hover:text-foreground"
              }`}
            >
              <LuList className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PlayersToolbar;
