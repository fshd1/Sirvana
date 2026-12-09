import {
  LuLayoutDashboard,
  LuClipboardList,
  LuUsers,
  LuGitFork,
  LuGamepad2,
  LuSettings,
} from "react-icons/lu";

const tabs = [
  {
    value: "overview",
    label: "نمای کلی",
    icon: LuLayoutDashboard,
  },
  {
    value: "registrations",
    label: "درخواست‌ها",
    icon: LuClipboardList,
  },
  {
    value: "teams",
    label: "تیم‌ها",
    icon: LuUsers,
  },
  {
    value: "bracket",
    label: "جدول مسابقات",
    icon: LuGitFork,
  },
  {
    value: "matches",
    label: "مسابقات",
    icon: LuGamepad2,
  },
  {
    value: "settings",
    label: "تنظیمات",
    icon: LuSettings,
  },
];

function TournamentDashboardTabs({ activeTab, onChange, pendingCount }) {
  return (
    <div className="flex min-w-0 gap-2 overflow-x-auto rounded-2xl border border-border bg-surface p-2">
      {tabs.map(({ value, label, icon: Icon }) => {
        const isActive = activeTab === value;

        return (
          <button
            key={value}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(value)}
            className={`flex shrink-0 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 py-4 text-xs font-medium transition-colors sm:text-sm ${
              isActive
                ? "bg-primary/10 text-primary"
                : "text-muted hover:bg-surface-elevated"
            }`}
          >
            <Icon className="size-5" />

            {label}

            {value === "registrations" && pendingCount > 0 && (
              <span className="rounded-md bg-warning/10 px-2 py-1 text-[10px] text-warning">
                {pendingCount.toLocaleString("fa-IR")}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export default TournamentDashboardTabs;
