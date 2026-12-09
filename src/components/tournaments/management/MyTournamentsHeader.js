import Link from "next/link";

import { LuTrophy, LuPlus, LuArrowRight } from "react-icons/lu";

function MyTournamentsHeader() {
  return (
    <div className="flex flex-col gap-6">
      <Link
        href="/profile"
        className="flex w-fit items-center gap-2 text-sm text-muted hover:text-primary"
      >
        <LuArrowRight className="size-5" />
        بازگشت به پروفایل
      </Link>

      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-4">
          <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <LuTrophy className="size-8" />
          </div>

          <div className="flex min-w-0 flex-col gap-3">
            <h1 className="text-xl font-black sm:text-2xl">تورنمنت‌های من</h1>

            <p className="text-xs leading-7 text-muted sm:text-sm">
              مدیریت مسابقات و پیگیری وضعیت حضور تیم‌ها
            </p>
          </div>
        </div>

        <Link
          href="/tournaments/create"
          className="flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary-hover"
        >
          <LuPlus className="size-5" />
          برگزاری تورنمنت
        </Link>
      </div>
    </div>
  );
}

export default MyTournamentsHeader;
