"use client";

import { useState } from "react";

import Link from "next/link";

import { LuTrophy, LuPlus } from "react-icons/lu";

import TournamentFilters from "./TournamentFilters";
import TournamentCard from "./TournamentCard";
import TournamentsEmptyState from "./TournamentsEmptyState";

function TournamentsContent({ initialTournaments = [] }) {
  const [activeStatus, setActiveStatus] = useState("all");

  const [search, setSearch] = useState("");

  const [sort, setSort] = useState("newest");

  function resetFilters() {
    setActiveStatus("all");
    setSearch("");
    setSort("newest");
  }

  const searchTerm = search.trim().toLowerCase();

  const filteredTournaments = initialTournaments.filter((tournament) => {
    const matchesStatus =
      activeStatus === "all" || tournament.status === activeStatus;

    const matchesSearch = [
      tournament.title,
      tournament.description,
      tournament.organizer,
    ].some((value) => value.toLowerCase().includes(searchTerm));

    return matchesStatus && matchesSearch;
  });

  const sortedTournaments = [...filteredTournaments].sort((a, b) => {
    switch (sort) {
      case "highest_prize":
        return b.prizePool - a.prizePool;

      case "lowest_prize":
        return a.prizePool - b.prizePool;

      case "oldest":
        return (
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        );

      case "newest":
      default:
        return (
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
    }
  });

  return (
    <section className="flex min-w-0 flex-col gap-6 lg:gap-8">
      {/* Header */}

      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <LuTrophy className="size-7" />
          </div>

          <div className="flex min-w-0 flex-col gap-2">
            <h2 className="text-xl font-black lg:text-2xl">تورنمنت‌ها</h2>

            <p className="text-xs leading-7 text-muted sm:text-sm">
              مسابقات فعال، آینده و برگزارشده را دنبال کنید.
            </p>
          </div>
        </div>

        <Link
          href="/tournaments/create"
          prefetch={false}
          className="flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl border border-primary/30 bg-primary/5 px-5 text-sm font-bold text-primary transition-colors hover:bg-primary/10"
        >
          <LuPlus className="size-5" />
          برگزاری تورنمنت
        </Link>
      </div>

      {/* Filters */}

      <TournamentFilters
        tournaments={initialTournaments}
        activeStatus={activeStatus}
        onStatusChange={setActiveStatus}
        search={search}
        onSearchChange={setSearch}
        sort={sort}
        onSortChange={setSort}
      />

      {/* Results Count */}

      <div
        aria-live="polite"
        className="flex items-center gap-2 text-sm text-muted"
      >
        <LuTrophy className="size-5" />

        {sortedTournaments.length.toLocaleString("fa-IR")}
        {" تورنمنت یافت شد"}
      </div>

      {/* Tournament Grid */}

      {sortedTournaments.length > 0 ? (
        <div className="grid min-w-0 grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {sortedTournaments.map((tournament) => (
            <TournamentCard key={tournament.id} tournament={tournament} />
          ))}
        </div>
      ) : (
        <TournamentsEmptyState onReset={resetFilters} />
      )}
    </section>
  );
}

export default TournamentsContent;
