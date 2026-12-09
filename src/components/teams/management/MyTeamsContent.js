"use client";

import { useState } from "react";

import { LuInfo, LuSearch, LuShield } from "react-icons/lu";

import MyTeamCard from "./MyTeamCard";
import MyTeamsEmptyState from "./MyTeamsEmptyState";
import MyTeamsHeader from "./MyTeamsHeader";
import MyTeamsStats from "./MyTeamsStats";

const TABS = [
  {
    value: "all",
    label: "همه تیم‌ها",
  },
  {
    value: "owner",
    label: "مالک تیم",
  },
  {
    value: "captain",
    label: "کاپیتان",
  },
  {
    value: "member",
    label: "عضو تیم",
  },
];

function MyTeamsContent({ initialTeams = [] }) {
  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");

  function resetFilters() {
    setActiveTab("all");
    setSearch("");
  }

  const searchTerm = search.trim().toLowerCase();

  const filteredTeams = initialTeams.filter((team) => {
    const matchesTab = activeTab === "all" || team.membershipRole === activeTab;

    const matchesSearch = [team.name, team.tag].some((value) =>
      value.toLowerCase().includes(searchTerm),
    );

    return matchesTab && matchesSearch;
  });

  return (
    <div className="flex min-w-0 flex-col gap-6 lg:gap-8">
      <MyTeamsHeader />

      <MyTeamsStats teams={initialTeams} />

      {/* Demo Notice */}

      <div className="flex items-start gap-3 rounded-xl border border-info/20 bg-info/5 p-4">
        <LuInfo className="mt-1 size-5 shrink-0 text-info" />

        <p className="text-xs leading-7 text-muted">
          اطلاعات تیم‌ها در این بخش آزمایشی هستند. مدیریت واقعی تیم‌ها پس از
          اتصال به API فعال خواهد شد.
        </p>
      </div>

      {/* Filters */}

      <div className="flex min-w-0 flex-col gap-4 rounded-2xl border border-border bg-surface p-4">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.value;

            const count =
              tab.value === "all"
                ? initialTeams.length
                : initialTeams.filter(
                    (team) => team.membershipRole === tab.value,
                  ).length;

            return (
              <button
                key={tab.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveTab(tab.value)}
                className={`flex min-h-12 items-center justify-center gap-2 rounded-xl border px-2 text-xs transition-colors sm:text-sm ${
                  isActive
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-surface-elevated/30 text-muted hover:border-primary/30"
                }`}
              >
                {tab.label}

                <span
                  className={`rounded-md px-2 py-1 text-xs ${
                    isActive ? "bg-primary/10" : "bg-surface-elevated"
                  }`}
                >
                  {count.toLocaleString("fa-IR")}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative min-w-0">
          <LuSearch className="pointer-events-none absolute inset-s-4 top-1/2 size-5 -translate-y-1/2 text-muted" />

          <input
            type="search"
            aria-label="جستجوی تیم‌های من"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="جستجو بر اساس نام یا تگ تیم..."
            className="h-12 w-full rounded-xl border border-border bg-surface-elevated/50 ps-12 pe-4 text-sm outline-none focus:border-primary"
          />
        </div>
      </div>

      {/* Results */}

      <section className="flex min-w-0 flex-col gap-5">
        <div
          aria-live="polite"
          className="flex items-center gap-2 text-sm text-muted"
        >
          <LuShield className="size-5" />

          {filteredTeams.length.toLocaleString("fa-IR")}
          {" تیم یافت شد"}
        </div>

        {filteredTeams.length > 0 ? (
          <div className="grid min-w-0 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredTeams.map((team) => (
              <MyTeamCard key={team.id} team={team} />
            ))}
          </div>
        ) : (
          <MyTeamsEmptyState
            hasTeams={initialTeams.length > 0}
            onReset={resetFilters}
          />
        )}
      </section>
    </div>
  );
}

export default MyTeamsContent;
