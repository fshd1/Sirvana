import Link from "next/link";

import { LuTrophy, LuSearchX, LuPlus, LuArrowLeft } from "react-icons/lu";

import Button from "../../ui/Button";

function MyTournamentsEmptyState({ activeTab, hasFilters, onReset }) {
  const isOrganized = activeTab === "organized";

  const Icon = hasFilters ? LuSearchX : LuTrophy;

  return (
    <div className="flex flex-col items-center gap-5 rounded-2xl border border-dashed border-border bg-surface px-5 py-16 text-center">
      <div className="flex size-20 items-center justify-center rounded-full bg-surface-elevated">
        <Icon className="size-10 text-muted" />
      </div>

      <h2 className="text-lg font-bold">
        {hasFilters
          ? "تورنمنتی پیدا نشد"
          : isOrganized
            ? "هنوز تورنمنتی برگزار نکرده‌اید"
            : "هنوز در تورنمنتی شرکت نکرده‌اید"}
      </h2>

      <p className="max-w-sm text-sm leading-8 text-muted">
        {hasFilters
          ? "عبارت جست‌وجو یا فیلترهای انتخاب‌شده را تغییر دهید."
          : isOrganized
            ? "اولین مسابقات خود را در جامعه سیروانا برگزار کنید."
            : "مسابقات فعال را بررسی کنید و تیم خود را ثبت‌نام کنید."}
      </p>

      {hasFilters ? (
        <Button variant="outline" onClick={onReset}>
          پاک کردن فیلترها
        </Button>
      ) : (
        <Link
          href={isOrganized ? "/tournaments/create" : "/tournaments"}
          className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-primary-foreground hover:bg-primary-hover"
        >
          {isOrganized ? (
            <LuPlus className="size-5" />
          ) : (
            <LuArrowLeft className="size-5" />
          )}

          {isOrganized ? "ساخت تورنمنت" : "مشاهده تورنمنت‌ها"}
        </Link>
      )}
    </div>
  );
}

export default MyTournamentsEmptyState;
