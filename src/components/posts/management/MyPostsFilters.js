import { LuSearch } from "react-icons/lu";

const tabs = [
  {
    value: "all",
    label: "همه",
  },
  {
    value: "active",
    label: "فعال",
  },
  {
    value: "inactive",
    label: "غیرفعال",
  },
  {
    value: "expired",
    label: "منقضی‌شده",
  },
];

function MyPostsFilters({
  posts,
  activeTab,
  onTabChange,
  search,
  onSearchChange,
}) {
  return (
    <div
      className="flex min-w-0 flex-col gap-4
    rounded-2xl border border-border
    bg-surface p-3 sm:p-4"
    >
      <div
        className="grid grid-cols-2 gap-2
      sm:grid-cols-4"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.value;

          const count =
            tab.value === "all"
              ? posts.length
              : posts.filter((post) => post.status === tab.value).length;

          return (
            <button
              key={tab.value}
              type="button"
              aria-pressed={isActive}
              onClick={() => onTabChange(tab.value)}
              className={`flex min-h-11 min-w-0
              items-center justify-center gap-2
              rounded-xl px-2 py-3 text-xs
              font-medium transition-colors
              sm:text-sm ${
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted hover:bg-surface-elevated"
              }`}
            >
              {tab.label}

              <span
                className={`rounded-md px-2 py-0.5
                text-xs ${isActive ? "bg-black/10" : "bg-surface-elevated"}`}
              >
                {count.toLocaleString("fa-IR")}
              </span>
            </button>
          );
        })}
      </div>

      <div className="relative min-w-0">
        <LuSearch
          className="pointer-events-none
        absolute inset-s-4 top-1/2 size-5
        -translate-y-1/2 text-muted"
        />

        <input
          type="search"
          aria-label="جستجو در آگهی‌های من"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="جستجو در آگهی‌های من..."
          className="h-12 w-full rounded-xl
          border border-border bg-surface-elevated/50
          ps-12 pe-4 text-sm outline-none
          focus:border-primary"
        />
      </div>
    </div>
  );
}

export default MyPostsFilters;
