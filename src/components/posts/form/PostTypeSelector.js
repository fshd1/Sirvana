import { LuCheck, LuInfo, LuUserRound, LuUsers } from "react-icons/lu";

import ProfilePanel from "../../profile/ProfilePanel";

const postTypes = [
  {
    value: "lft",
    title: "دنبال تیم هستم",
    abbreviation: "LFT",
    description: "به عنوان بازیکن به دنبال عضویت در یک تیم هستم.",
    icon: LuUserRound,
  },
  {
    value: "lfp",
    title: "دنبال بازیکن هستم",
    abbreviation: "LFP",
    description: "برای تکمیل ترکیب تیم خود به دنبال بازیکن هستم.",
    icon: LuUsers,
  },
];

function PostTypeSelector({ value, onChange, disabled = false }) {
  return (
    <ProfilePanel title="نوع آگهی" icon={LuUsers}>
      <div className="grid gap-3 sm:grid-cols-2">
        {postTypes.map((type) => {
          const Icon = type.icon;
          const isActive = value === type.value;

          return (
            <button
              key={type.value}
              type="button"
              disabled={disabled}
              aria-pressed={isActive}
              onClick={() => onChange(type.value)}
              className={`relative flex min-w-0 flex-col
              items-start gap-4 rounded-2xl border
              p-5 text-start transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${
                isActive
                  ? "border-primary bg-primary/5"
                  : "border-border bg-surface-elevated/30 hover:border-primary/40"
              }`}
            >
              {isActive && (
                <span
                  className="absolute inset-e-3 top-3
                flex size-6 items-center justify-center
                rounded-full bg-primary
                text-primary-foreground"
                >
                  <LuCheck className="size-4" />
                </span>
              )}

              <div
                className={`flex size-12 items-center
                justify-center rounded-xl ${
                  type.value === "lft"
                    ? "bg-success/10 text-success"
                    : "bg-info/10 text-info"
                }`}
              >
                <Icon className="size-6" />
              </div>

              <div className="flex flex-col gap-2">
                <span className="font-bold">{type.title}</span>

                <span
                  className="text-xs font-bold
                text-primary"
                >
                  {type.abbreviation}
                </span>

                <p className="text-xs leading-7 text-muted">
                  {type.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {disabled && (
        <p className="mt-4 text-xs leading-7 text-muted">
          نوع آگهی پس از انتشار قابل تغییر نیست.
        </p>
      )}

      {value === "lfp" && (
        <div
          className="mt-4 flex items-start gap-3
        rounded-xl border border-info/20
        bg-info/5 p-3 text-info"
        >
          <LuInfo className="mt-1 size-4 shrink-0" />

          <p className="text-xs leading-7">
            در نسخه نهایی، ثبت آگهی جذب بازیکن تنها برای مالک تیم امکان‌پذیر
            خواهد بود.
          </p>
        </div>
      )}
    </ProfilePanel>
  );
}

export default PostTypeSelector;
