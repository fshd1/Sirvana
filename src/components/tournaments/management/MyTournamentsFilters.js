import { LuTrophy, LuGamepad2, LuSearch } from "react-icons/lu";

import Input from "../../ui/Input";

import { TOURNAMENT_STATUSES } from "../../../constants/tournaments";

function MyTournamentsFilters({
  activeTab,
  onTabChange,
  organizedCount,
  participatedCount,
  search,
  onSearchChange,
  status,
  onStatusChange,
}) {
  const tabs = [
    {
      value: "organized",
      label: "تورنمنت‌های برگزارشده",
      count: organizedCount,
      icon: LuTrophy,
    },
    {
      value: "participated",
      label: "تورنمنت‌های شرکت‌کرده",
      count: participatedCount,
      icon: LuGamepad2,
    },
  ];

  return (
    <div className="flex min-w-0 flex-col gap-5 rounded-2xl border border-border bg-surface p-4 sm:p-5">
      <div className="grid grid-cols-2 gap-2 rounded-xl bg-surface-elevated p-1.5">
        {tabs.map(({ value, label, count, icon: Icon }) => {
          const isActive = activeTab === value;

          return (
            <button
              key={value}
              type="button"
              aria-pressed={isActive}
              onClick={() => onTabChange(value)}
              className={`flex min-w-0 flex-wrap items-center justify-center gap-2 rounded-lg px-2 py-3 text-xs font-medium transition-colors sm:text-sm ${
                isActive
                  ? "bg-surface text-primary shadow-sm"
                  : "text-muted hover:text-foreground"
              }`}
            >
              <Icon className="size-4 shrink-0 sm:size-5" />

              {label}

              <span className="rounded-md bg-primary/10 px-2 py-1 text-[10px] text-primary">
                {count.toLocaleString("fa-IR")}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_220px]">
        <Input
          id="my-tournament-search"
          aria-label="جست‌وجوی تورنمنت"
          icon={LuSearch}
          placeholder="جست‌وجوی تورنمنت..."
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />

        <select
          aria-label="وضعیت تورنمنت"
          value={status}
          onChange={(event) => onStatusChange(event.target.value)}
          className="h-12 w-full rounded-xl border border-border bg-surface-elevated px-4 text-sm outline-none focus:border-primary"
        >
          {TOURNAMENT_STATUSES.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default MyTournamentsFilters;
