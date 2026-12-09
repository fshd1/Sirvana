import {
  LuInfo,
  LuScrollText,
  LuTrophy,
  LuUsers,
  LuGitFork,
} from "react-icons/lu";

const tabs = [
  { value: "overview", label: "معرفی", icon: LuInfo },
  { value: "rules", label: "قوانین", icon: LuScrollText },
  { value: "prizes", label: "جوایز", icon: LuTrophy },
  { value: "teams", label: "تیم‌ها", icon: LuUsers },
  { value: "bracket", label: "جدول مسابقات", icon: LuGitFork },
];

function TournamentDetailsTabs({ activeTab, onTabChange }) {
  return (
    <div className="flex min-w-0 gap-2 overflow-x-auto rounded-2xl border border-border bg-surface p-2">
      {tabs.map(({ value, label, icon: Icon }) => (
        <button
          key={value}
          type="button"
          aria-pressed={activeTab === value}
          onClick={() => onTabChange(value)}
          className={`flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl px-4 text-xs font-bold transition-colors sm:flex-1 sm:text-sm ${
            activeTab === value
              ? "bg-primary/10 text-primary"
              : "text-muted hover:bg-surface-elevated"
          }`}
        >
          <Icon className="size-4" />
          {label}
        </button>
      ))}
    </div>
  );
}

export default TournamentDetailsTabs;
