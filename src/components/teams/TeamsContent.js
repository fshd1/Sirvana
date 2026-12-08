"use client";

import { useState } from "react";

import { LuSearch, LuSlidersHorizontal, LuUsers } from "react-icons/lu";

import TeamCard from "./TeamCard";
import TeamsEmptyState from "./TeamsEmptyState";
import TeamsFilters from "./TeamsFilters";

const DEFAULT_FILTERS = {
  rank: "all",
  isRecruiting: false,
};

const PAGE_SIZE = 6;

const SORT_OPTIONS = [
  {
    value: "newest",
    label: "جدیدترین تیم‌ها",
  },
  {
    value: "oldest",
    label: "قدیمی‌ترین تیم‌ها",
  },
  {
    value: "highest_mmr",
    label: "بیشترین میانگین MMR",
  },
  {
    value: "lowest_mmr",
    label: "کمترین میانگین MMR",
  },
];

function TeamsContent({ teams }) {
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [sort, setSort] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  function handleFilterChange(name, value) {
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));

    setVisibleCount(PAGE_SIZE);
  }

  function handleSearchChange(event) {
    setSearch(event.target.value);
    setVisibleCount(PAGE_SIZE);
  }

  function handleSortChange(event) {
    setSort(event.target.value);
    setVisibleCount(PAGE_SIZE);
  }

  function resetFilters() {
    setFilters(DEFAULT_FILTERS);
    setVisibleCount(PAGE_SIZE);
  }

  function resetAll() {
    resetFilters();
    setSearch("");
    setSort("newest");
  }

  const searchTerm = search.trim().toLowerCase();

  const filteredTeams = teams.filter((team) => {
    const matchesSearch = [team.name, team.tag, team.description].some(
      (value) => value.toLowerCase().includes(searchTerm),
    );

    const matchesRank =
      filters.rank === "all" || team.averageRank === filters.rank;

    const matchesRecruitment = !filters.isRecruiting || team.isRecruiting;

    return matchesSearch && matchesRank && matchesRecruitment;
  });

  const sortedTeams = [...filteredTeams];

  switch (sort) {
    case "oldest":
      sortedTeams.reverse();
      break;

    case "highest_mmr":
      sortedTeams.sort((a, b) => b.averageMmr - a.averageMmr);
      break;

    case "lowest_mmr":
      sortedTeams.sort((a, b) => a.averageMmr - b.averageMmr);
      break;

    default:
      break;
  }

  const visibleTeams = sortedTeams.slice(0, visibleCount);

  const activeFiltersCount =
    Number(filters.rank !== "all") + Number(filters.isRecruiting);

  return (
    <div className="flex min-w-0 flex-col gap-6">
      {/* Toolbar */}

      <div className="flex min-w-0 flex-col gap-3 rounded-2xl border border-border bg-surface p-4 lg:flex-row">
        <div className="relative min-w-0 flex-1">
          <LuSearch className="pointer-events-none absolute inset-s-4 top-1/2 size-5 -translate-y-1/2 text-muted" />

          <input
            type="search"
            aria-label="جستجوی تیم"
            value={search}
            onChange={handleSearchChange}
            placeholder="جستجوی نام یا تگ تیم..."
            className="h-12 w-full rounded-xl border border-border bg-surface-elevated/50 ps-12 pe-4 text-sm outline-none focus:border-primary"
          />
        </div>

        <select
          aria-label="مرتب‌سازی تیم‌ها"
          value={sort}
          onChange={handleSortChange}
          className="h-12 w-full rounded-xl border border-border bg-surface-elevated px-4 text-sm outline-none focus:border-primary lg:w-56"
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <button
          type="button"
          aria-expanded={showFilters}
          aria-controls="teams-filters"
          onClick={() => setShowFilters((prev) => !prev)}
          className="flex h-12 items-center justify-center gap-2 rounded-xl border border-border text-sm lg:hidden"
        >
          <LuSlidersHorizontal className="size-5" />
          فیلترها
          {activeFiltersCount > 0 && (
            <span className="rounded-md bg-primary/10 px-2 py-1 text-xs text-primary">
              {activeFiltersCount.toLocaleString("fa-IR")}
            </span>
          )}
        </button>
      </div>

      {/* Main Content */}

      <div className="grid min-w-0 items-start gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
        <div
          id="teams-filters"
          className={`min-w-0 lg:sticky lg:top-28 lg:block ${
            showFilters ? "block" : "hidden"
          }`}
        >
          <TeamsFilters
            filters={filters}
            onChange={handleFilterChange}
            onReset={resetFilters}
          />
        </div>

        <section className="flex min-w-0 flex-col gap-5">
          <div
            aria-live="polite"
            className="flex items-center gap-2 text-sm text-muted"
          >
            <LuUsers className="size-5" />

            {sortedTeams.length.toLocaleString("fa-IR")}
            {" تیم یافت شد"}
          </div>

          {visibleTeams.length > 0 ? (
            <>
              <div className="grid min-w-0 gap-4 sm:grid-cols-2 2xl:grid-cols-3">
                {visibleTeams.map((team) => (
                  <TeamCard key={team.id} team={team} />
                ))}
              </div>

              {visibleCount < sortedTeams.length && (
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  className="mx-auto flex h-12 items-center justify-center rounded-xl border border-border bg-surface px-8 text-sm transition-colors hover:border-primary hover:text-primary"
                >
                  نمایش تیم‌های بیشتر
                </button>
              )}
            </>
          ) : (
            <TeamsEmptyState onReset={resetAll} />
          )}
        </section>
      </div>
    </div>
  );
}

export default TeamsContent;
