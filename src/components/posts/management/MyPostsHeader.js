import Link from "next/link";

import { LuArrowRight, LuMegaphone, LuPlus } from "react-icons/lu";

function MyPostsHeader() {
  return (
    <div className="flex flex-col gap-5">
      <Link
        href="/profile"
        className="flex w-fit items-center gap-2
        text-sm text-muted transition-colors
        hover:text-primary"
      >
        <LuArrowRight className="size-5" />
        بازگشت به پروفایل
      </Link>

      <div
        className="flex flex-col gap-4
      sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex items-center gap-4">
          <div
            className="flex size-14 shrink-0
          items-center justify-center rounded-2xl
          bg-primary/10 text-primary"
          >
            <LuMegaphone className="size-7" />
          </div>

          <div className="flex flex-col gap-2">
            <h1 className="text-xl font-black lg:text-2xl">آگهی‌های من</h1>

            <p
              className="text-xs leading-6
            text-muted sm:text-sm"
            >
              مدیریت و بررسی وضعیت آگهی‌های همکاری
            </p>
          </div>
        </div>

        <Link
          href="/posts/create"
          prefetch={false}
          className="flex h-12 items-center
          justify-center gap-2 rounded-xl
          bg-primary px-6 text-sm font-bold
          text-primary-foreground
          transition-colors hover:bg-primary-hover"
        >
          <LuPlus className="size-5" />
          ثبت آگهی جدید
        </Link>
      </div>
    </div>
  );
}

export default MyPostsHeader;
