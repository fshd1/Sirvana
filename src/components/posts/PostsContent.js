"use client";

import { useState } from "react";

import {
  LuLayoutGrid,
  LuSearch,
  LuSlidersHorizontal,
  LuUserRound,
  LuUsers,
} from "react-icons/lu";

import PostCard from "./PostCard";
import PostsEmptyState from "./PostsEmptyState";
import PostsFilters from "./PostsFilters";

const defaultFilters = {
  rank: "all",
  role: "all",
  playTime: "all",
};

const tabs = [
  {
    value: "all",
    label: "همه آگهی‌ها",
    icon: LuLayoutGrid,
  },
  {
    value: "lft",
    label: "دنبال تیم",
    icon: LuUserRound,
  },
  {
    value: "lfp",
    label: "دنبال بازیکن",
    icon: LuUsers,
  },
];

const PAGE_SIZE = 6;

function PostsContent({ posts }) {
  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [filters, setFilters] = useState(defaultFilters);
  const [showFilters, setShowFilters] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  function updateFilter(name, value) {
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));

    setVisibleCount(PAGE_SIZE);
  }

  function resetFilters() {
    setFilters(defaultFilters);
    setVisibleCount(PAGE_SIZE);
  }

  function resetAll() {
    setActiveTab("all");
    setSearch("");
    setSort("newest");
    resetFilters();
  }

  const searchTerm = search.trim().toLowerCase();

  const filteredPosts = posts.filter((post) => {
    const matchesType = activeTab === "all" || post.type === activeTab;

    const matchesRank = filters.rank === "all" || post.rank === filters.rank;

    const matchesRole = filters.role === "all" || post.role === filters.role;

    const matchesPlayTime =
      filters.playTime === "all" || post.playTime === filters.playTime;

    const matchesSearch = [post.title, post.description, post.username].some(
      (value) => value.toLowerCase().includes(searchTerm),
    );

    return (
      matchesType &&
      matchesRank &&
      matchesRole &&
      matchesPlayTime &&
      matchesSearch
    );
  });

  // ترتیب اولیه Mock Data از جدید به قدیم است.
  const sortedPosts =
    sort === "oldest" ? [...filteredPosts].reverse() : filteredPosts;

  const visiblePosts = sortedPosts.slice(0, visibleCount);

  return (
    <div className="flex min-w-0 flex-col gap-6">
      {/* Tabs */}

      <div
        className="grid grid-cols-3 gap-2
      rounded-2xl border border-border
      bg-surface p-2"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.value;

          return (
            <button
              key={tab.value}
              type="button"
              aria-pressed={isActive}
              onClick={() => {
                setActiveTab(tab.value);
                setVisibleCount(PAGE_SIZE);
              }}
              className={`flex min-h-12 min-w-0
              items-center justify-center gap-2
              rounded-xl px-2 py-3 text-xs
              font-medium transition-colors sm:text-sm ${
                isActive
                  ? "bg-primary text-white"
                  : "text-muted hover:bg-surface-elevated"
              }`}
            >
              <Icon className="hidden size-5 shrink-0 sm:block" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Search & Sort */}

      <div
        className="flex flex-col gap-3
      sm:flex-row sm:items-center"
      >
        <div className="relative min-w-0 flex-1">
          <LuSearch
            className="pointer-events-none
          absolute start-4 top-1/2 size-5
          -translate-y-1/2 text-muted"
          />

          <input
            type="search"
            aria-label="جستجوی آگهی‌ها"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            placeholder="جستجو در آگهی‌ها..."
            className="h-12 w-full rounded-xl
            border border-border bg-surface
            ps-12 pe-4 text-sm outline-none
            focus:border-primary"
          />
        </div>

        <select
          aria-label="مرتب‌سازی آگهی‌ها"
          value={sort}
          onChange={(event) => {
            setSort(event.target.value);
            setVisibleCount(PAGE_SIZE);
          }}
          className="h-12 rounded-xl border
          border-border bg-surface px-4
          text-sm text-foreground"
        >
          <option value="newest">جدیدترین</option>
          <option value="oldest">قدیمی‌ترین</option>
        </select>

        <button
          type="button"
          aria-expanded={showFilters}
          onClick={() => setShowFilters((prev) => !prev)}
          className="flex h-12 items-center
          justify-center gap-2 rounded-xl
          border border-border bg-surface
          px-4 text-sm lg:hidden"
        >
          <LuSlidersHorizontal className="size-5" />
          فیلترها
        </button>
      </div>

      {/* Layout */}

      <div
        className="grid min-w-0 items-start gap-6
      lg:grid-cols-[260px_minmax(0,1fr)]"
      >
        <div className={showFilters ? "block" : "hidden lg:block"}>
          <PostsFilters
            filters={filters}
            onChange={updateFilter}
            onReset={resetFilters}
          />
        </div>

        <div className="flex min-w-0 flex-col gap-5">
          <p aria-live="polite" className="text-sm text-muted">
            <span className="font-bold text-foreground">
              {filteredPosts.length.toLocaleString("fa-IR")}
            </span>{" "}
            آگهی پیدا شد
          </p>

          {visiblePosts.length > 0 ? (
            <div
              className="grid min-w-0 gap-4
            md:grid-cols-2"
            >
              {visiblePosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <PostsEmptyState onReset={resetAll} />
          )}

          {visibleCount < sortedPosts.length && (
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
              className="mx-auto rounded-xl
              border border-border bg-surface
              px-8 py-3 text-sm font-medium
              transition-colors hover:border-primary
              hover:text-primary"
            >
              نمایش آگهی‌های بیشتر
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default PostsContent;
