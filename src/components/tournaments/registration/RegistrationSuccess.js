import Link from "next/link";

import {
  LuCircleCheck,
  LuTrophy,
  LuShield,
  LuClock,
  LuArrowLeft,
} from "react-icons/lu";

function RegistrationSuccess({ tournament, team }) {
  return (
    <section
      role="status"
      className="mx-auto flex max-w-xl flex-col items-center gap-6 rounded-3xl border border-border bg-surface p-6 text-center sm:p-10"
    >
      <div className="flex size-24 items-center justify-center rounded-full border border-success/20 bg-success/10 text-success">
        <LuCircleCheck className="size-14" />
      </div>

      <h1 className="text-xl font-black sm:text-2xl">
        ثبت‌نام آزمایشی موفق بود!
      </h1>

      <p className="text-sm leading-8 text-muted">
        فرایند ثبت‌نام تیم شما با موفقیت انجام شد. در نسخه نهایی، درخواست برای
        بررسی به برگزارکننده ارسال خواهد شد.
      </p>

      <div className="flex w-full flex-col gap-5 rounded-2xl bg-surface-elevated p-5">
        <div className="flex items-center gap-3 text-sm">
          <LuTrophy className="size-5 shrink-0 text-warning" />

          <span className="text-muted">تورنمنت</span>

          <span className="ms-auto font-bold">{tournament.title}</span>
        </div>

        <div className="flex items-center gap-3 text-sm">
          <LuShield className="size-5 shrink-0 text-primary" />

          <span className="text-muted">تیم</span>

          <span className="ms-auto font-bold">{team.name}</span>
        </div>

        <div className="flex items-center gap-3 text-sm">
          <LuClock className="size-5 shrink-0 text-warning" />

          <span className="text-muted">وضعیت آزمایشی</span>

          <span className="ms-auto text-xs font-bold text-warning">
            در انتظار بررسی
          </span>
        </div>
      </div>

      <p className="text-xs leading-7 text-muted">
        این ثبت‌نام در دیتابیس ذخیره نشده است.
      </p>

      <div className="grid w-full gap-3 sm:grid-cols-2">
        <Link
          href={`/tournaments/${tournament.id}`}
          className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-3 text-sm font-bold text-primary-foreground hover:bg-primary-hover"
        >
          مشاهده تورنمنت
          <LuArrowLeft className="size-4" />
        </Link>

        <Link
          href="/tournaments"
          className="flex min-h-12 items-center justify-center rounded-xl border border-border px-3 text-sm hover:border-primary"
        >
          سایر تورنمنت‌ها
        </Link>
      </div>
    </section>
  );
}

export default RegistrationSuccess;
