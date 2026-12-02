"use client";

import { useState } from "react";

import Container from "../ui/Container";
import PlayersEmptyState from "./PlayersEmptyState";
import PlayersFilters from "./PlayersFilters";
import PlayersGrid from "./PlayersGrid";
import PlayersPagination from "./PlayersPagination";
import PlayersToolbar from "./PlayersToolbar";

import { DEFAULT_PLAYER_FILTERS } from "../../constants/playerFilters";
import { mockPlayers } from "../../data/mockPlayers";

const PAGE_SIZE = 6;

function PlayersContent() {
  const [filters, setFilters] = useState({
    ...DEFAULT_PLAYER_FILTERS,
  });

  const [appliedFilters, setAppliedFilters] = useState({
    ...DEFAULT_PLAYER_FILTERS,
  });

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [view, setView] = useState("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  function handleFilterChange(name, value) {
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleApplyFilters() {
    setAppliedFilters({ ...filters });
    setCurrentPage(1);
    setShowFilters(false);
  }

  function handleResetFilters() {
    setFilters({ ...DEFAULT_PLAYER_FILTERS });
    setAppliedFilters({ ...DEFAULT_PLAYER_FILTERS });
    setSearch("");
    setCurrentPage(1);
  }

  function handleSearchChange(value) {
    setSearch(value);
    setCurrentPage(1);
  }

  function handleSortChange(value) {
    setSort(value);
    setCurrentPage(1);
  }

  const filteredPlayers = mockPlayers.filter((player) => {
    const matchesSearch = player.username
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    const matchesRole =
      appliedFilters.role === "all" || player.role === appliedFilters.role;

    const matchesRank =
      appliedFilters.rank === "all" || player.rank === appliedFilters.rank;

    const matchesPlayTime =
      appliedFilters.playTime === "all" ||
      player.playTime === appliedFilters.playTime;

    const matchesLookingForTeam =
      !appliedFilters.isLookingForTeam || player.isLookingForTeam;

    return (
      matchesSearch &&
      matchesRole &&
      matchesRank &&
      matchesPlayTime &&
      matchesLookingForTeam
    );
  });

  const sortedPlayers = [...filteredPlayers].sort((a, b) => {
    switch (sort) {
      case "highest_mmr":
        return b.mmr - a.mmr;

      case "lowest_mmr":
        return a.mmr - b.mmr;

      case "oldest":
        return Number(a.id) - Number(b.id);

      default:
        return Number(b.id) - Number(a.id);
    }
  });

  const totalPages = Math.ceil(sortedPlayers.length / PAGE_SIZE);

  const visiblePlayers = sortedPlayers.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  return (
    <Container className="relative z-10 mt-6 lg:mt-8">
      <div className="grid min-w-0 grid-cols-1 items-start gap-6 lg:grid-cols-[260px_minmax(0,1fr)] xl:grid-cols-[280px_minmax(0,1fr)]">
        <div className="hidden min-w-0 lg:block">
          <PlayersFilters
            filters={filters}
            onChange={handleFilterChange}
            onApply={handleApplyFilters}
            onReset={handleResetFilters}
          />
        </div>

        <section
          aria-label="نتایج جستجوی بازیکنان"
          className="flex min-w-0 flex-col gap-5"
        >
          <PlayersToolbar
            search={search}
            onSearchChange={handleSearchChange}
            sort={sort}
            onSortChange={handleSortChange}
            view={view}
            onViewChange={setView}
            total={sortedPlayers.length}
            onOpenFilters={() => setShowFilters((prev) => !prev)}
          />

          {showFilters && (
            <div className="lg:hidden">
              <PlayersFilters
                filters={filters}
                onChange={handleFilterChange}
                onApply={handleApplyFilters}
                onReset={handleResetFilters}
                onClose={() => setShowFilters(false)}
              />
            </div>
          )}

          {visiblePlayers.length > 0 ? (
            <>
              <PlayersGrid players={visiblePlayers} view={view} />

              <PlayersPagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </>
          ) : (
            <PlayersEmptyState onReset={handleResetFilters} />
          )}
        </section>
      </div>
    </Container>
  );
}

export default PlayersContent;
