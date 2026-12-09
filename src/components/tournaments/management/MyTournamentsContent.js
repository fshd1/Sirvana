"use client";

import { useState } from "react";

import { LuInfo } from "react-icons/lu";

import MyTournamentsHeader from "./MyTournamentsHeader";
import MyTournamentsStats from "./MyTournamentsStats";
import MyTournamentsFilters from "./MyTournamentsFilters";
import MyOrganizedTournamentCard from "./MyOrganizedTournamentCard";
import MyParticipatedTournamentCard from "./MyParticipatedTournamentCard";
import MyTournamentsEmptyState from "./MyTournamentsEmptyState";

function MyTournamentsContent({
  organizedTournaments = [],
  participatedTournaments = [],
}) {
  const [activeTab, setActiveTab] = useState("organized");

  const [search, setSearch] = useState("");

  const [status, setStatus] = useState("all");

  const isOrganized = activeTab === "organized";

  const tournaments = isOrganized
    ? organizedTournaments
    : participatedTournaments;

  const normalizedSearch = search.trim().toLowerCase();

  const filteredTournaments = tournaments.filter((tournament) => {
    const matchesStatus = status === "all" || tournament.status === status;

    const searchableFields = [
      tournament.title,
      tournament.description,
      tournament.organizer,
      tournament.team?.name,
    ];

    const matchesSearch =
      !normalizedSearch ||
      searchableFields.some((field) =>
        String(field ?? "")
          .toLowerCase()
          .includes(normalizedSearch),
      );

    return matchesStatus && matchesSearch;
  });

  const hasFilters = normalizedSearch !== "" || status !== "all";

  function resetFilters() {
    setSearch("");
    setStatus("all");
  }

  function handleTabChange(tab) {
    setActiveTab(tab);
    resetFilters();
  }

  return (
    <div className="flex min-w-0 flex-col gap-6 lg:gap-8">
      <MyTournamentsHeader />

      <MyTournamentsStats
        organizedTournaments={organizedTournaments}
        participatedTournaments={participatedTournaments}
      />

      <MyTournamentsFilters
        activeTab={activeTab}
        onTabChange={handleTabChange}
        organizedCount={organizedTournaments.length}
        participatedCount={participatedTournaments.length}
        search={search}
        onSearchChange={setSearch}
        status={status}
        onStatusChange={setStatus}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-bold sm:text-lg">
          {isOrganized ? "مسابقات برگزارشده توسط من" : "مسابقات شرکت‌کرده"}
        </h2>

        <span className="text-xs text-muted">
          {filteredTournaments.length.toLocaleString("fa-IR")}
          {" مورد"}
        </span>
      </div>

      {filteredTournaments.length > 0 ? (
        <div className="grid min-w-0 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredTournaments.map((tournament) =>
            isOrganized ? (
              <MyOrganizedTournamentCard
                key={tournament.id}
                tournament={tournament}
              />
            ) : (
              <MyParticipatedTournamentCard
                key={tournament.registrationId}
                tournament={tournament}
              />
            ),
          )}
        </div>
      ) : (
        <MyTournamentsEmptyState
          activeTab={activeTab}
          hasFilters={hasFilters}
          onReset={resetFilters}
        />
      )}

      <div className="flex items-start gap-3 rounded-xl border border-info/20 bg-info/5 p-4">
        <LuInfo className="mt-1 size-5 shrink-0 text-info" />

        <p className="text-xs leading-7 text-muted">
          اطلاعات این صفحه در حال حاضر آزمایشی هستند. در نسخه نهایی، تورنمنت‌ها
          و ثبت‌نام‌ها بر اساس حساب کاربری شما از سرور دریافت خواهند شد.
        </p>
      </div>
    </div>
  );
}

export default MyTournamentsContent;
