import Link from "next/link";

import { LuMegaphone, LuPlus, LuSearchX } from "react-icons/lu";

import Button from "../../ui/Button";

function MyPostsEmptyState({ hasPosts, onReset }) {
  const Icon = hasPosts ? LuSearchX : LuMegaphone;

  return (
    <div
      className="flex min-h-80 flex-col
    items-center justify-center gap-4
    rounded-2xl border border-dashed
    border-border bg-surface p-6 text-center"
    >
      <div
        className="flex size-20 items-center
      justify-center rounded-full
      bg-surface-elevated text-muted"
      >
        <Icon className="size-9" />
      </div>

      <h2 className="text-lg font-bold">
        {hasPosts ? "آگهی مورد نظر پیدا نشد" : "هنوز آگهی ثبت نکرده‌اید"}
      </h2>

      <p
        className="max-w-sm text-sm
      leading-7 text-muted"
      >
        {hasPosts
          ? "فیلتر یا عبارت جستجو را تغییر دهید."
          : "اولین آگهی همکاری خود را ثبت کنید و فرصت‌های جدیدی برای پیدا کردن تیم یا بازیکن بسازید."}
      </p>

      {hasPosts ? (
        <Button type="button" variant="outline" onClick={onReset}>
          پاک کردن فیلترها
        </Button>
      ) : (
        <Link
          href="/posts/create"
          className="flex h-12 items-center
          justify-center gap-2 rounded-xl
          bg-primary px-6 text-sm font-bold
          text-primary-foreground
          hover:bg-primary-hover"
        >
          <LuPlus className="size-5" />
          ثبت اولین آگهی
        </Link>
      )}
    </div>
  );
}

export default MyPostsEmptyState;
