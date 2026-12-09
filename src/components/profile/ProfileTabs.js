"use client";

import {
  LuClock,
  LuMegaphone,
  LuTrophy,
  LuUserRound,
  LuUsers,
} from "react-icons/lu";

const tabs = [
  {
    id: "overview",
    title: "نمای کلی",
    icon: LuUserRound,
  },
  {
    id: "posts",
    title: "آگهی‌های من",
    icon: LuMegaphone,
  },
  {
    id: "teams",
    title: "تیم‌ها",
    icon: LuUsers,
  },
  {
    id: "activities",
    title: "فعالیت‌ها",
    icon: LuClock,
  },
  {
    id: "tournaments",
    title: "تورنمنت‌ها",
    icon: LuTrophy,
  },
];

function ProfileTabs({ activeTab, onChange }) {
  return (
    <nav
      aria-label="بخش‌های پروفایل"
      className="grid grid-cols-4 border-b border-border sm:flex sm:justify-center sm:gap-8 lg:gap-12"
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            aria-pressed={isActive}
            className={`relative flex min-w-0 flex-col items-center justify-center gap-2 px-1 py-4 text-xs font-medium transition-colors sm:flex-row sm:px-5 sm:text-sm ${
              isActive ? "text-primary" : "text-muted hover:text-foreground"
            }`}
          >
            <Icon className="size-5 shrink-0" />

            <span className="text-center">{tab.title}</span>

            {isActive && (
              <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-primary shadow-[0_0_12px_var(--primary)]" />
            )}
          </button>
        );
      })}
    </nav>
  );
}

export default ProfileTabs;
