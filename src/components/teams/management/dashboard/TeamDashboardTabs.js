import { LuUsers, LuInbox, LuSettings } from "react-icons/lu";

function TeamDashboardTabs({ activeTab, onChange, canManage, requestsCount }) {
  const tabs = [
    {
      value: "members",
      label: "اعضای تیم",
      icon: LuUsers,
    },
    ...(canManage
      ? [
          {
            value: "requests",
            label: "درخواست‌های عضویت",
            icon: LuInbox,
          },
        ]
      : []),
    {
      value: "settings",
      label: "تنظیمات تیم",
      icon: LuSettings,
    },
  ];

  return (
    <div
      className={`grid gap-3 rounded-2xl border border-border bg-surface p-3 ${
        canManage ? "grid-cols-1 sm:grid-cols-3" : "grid-cols-2"
      }`}
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.value;

        return (
          <button
            key={tab.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(tab.value)}
            className={`flex min-h-12 items-center justify-center gap-2 rounded-xl border px-3 text-xs transition-colors sm:text-sm ${
              isActive
                ? "border-primary bg-primary/10 text-primary"
                : "border-transparent text-muted hover:bg-surface-elevated"
            }`}
          >
            <Icon className="size-5 shrink-0" />

            {tab.label}

            {tab.value === "requests" && requestsCount > 0 && (
              <span className="rounded-md bg-primary/10 px-2 py-1 text-xs text-primary">
                {requestsCount.toLocaleString("fa-IR")}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export default TeamDashboardTabs;
