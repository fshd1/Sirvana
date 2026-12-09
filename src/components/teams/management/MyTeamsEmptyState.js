import Link from "next/link";

import { LuShield, LuSearchX, LuPlus } from "react-icons/lu";

import Button from "../../ui/Button";

function MyTeamsEmptyState({ hasTeams, onReset }) {
  const Icon = hasTeams ? LuSearchX : LuShield;

  return (
    <div className="flex min-h-80 flex-col items-center justify-center gap-5 rounded-2xl border border-dashed border-border bg-surface p-6 text-center">
      <div className="flex size-20 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <Icon className="size-10" />
      </div>

      <h2 className="text-lg font-bold">
        {hasTeams ? "تیمی یافت نشد" : "هنوز عضو تیمی نیستید"}
      </h2>

      <p className="max-w-sm text-sm leading-8 text-muted">
        {hasTeams
          ? "عبارت جستجو یا فیلتر انتخاب‌شده را تغییر دهید."
          : "تیم خود را بسازید یا به یکی از تیم‌های فعال سیروانا بپیوندید."}
      </p>

      {hasTeams ? (
        <Button variant="outline" onClick={onReset}>
          پاک کردن فیلترها
        </Button>
      ) : (
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/teams/create"
            className="flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-primary-foreground hover:bg-primary-hover"
          >
            <LuPlus className="size-5" />
            ساخت تیم
          </Link>

          <Link
            href="/teams"
            className="flex h-12 items-center justify-center rounded-xl border border-border px-5 text-sm hover:text-primary"
          >
            مشاهده تیم‌ها
          </Link>
        </div>
      )}
    </div>
  );
}

export default MyTeamsEmptyState;
