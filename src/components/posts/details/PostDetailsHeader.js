import Link from "next/link";

import {
  LuArrowRight,
  LuCalendarDays,
  LuCircleCheck,
  LuUserRound,
  LuUsers,
} from "react-icons/lu";

function PostDetailsHeader({ post }) {
  const isLft = post.type === "lft";

  return (
    <section className="flex min-w-0 flex-col gap-5">
      <Link
        href="/posts"
        className="flex w-fit items-center gap-2 text-sm text-muted transition-colors hover:text-primary"
      >
        <LuArrowRight className="size-5" />
        بازگشت به آگهی‌ها
      </Link>

      <div className="relative isolate flex min-w-0 flex-col gap-5 overflow-hidden rounded-2xl border border-border bg-surface p-5 sm:p-8">
        <div className="pointer-events-none absolute -end-16 -top-20 -z-10 size-64 rounded-full bg-primary/10 blur-3xl" />

        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-bold ${
              isLft
                ? "border-success/20 bg-success/10 text-success"
                : "border-info/20 bg-info/10 text-info"
            }`}
          >
            {isLft ? (
              <LuUserRound className="size-4" />
            ) : (
              <LuUsers className="size-4" />
            )}

            {isLft ? "LFT — دنبال تیم" : "LFP — دنبال بازیکن"}
          </span>

          <span className="flex items-center gap-1.5 text-xs text-success">
            <LuCircleCheck className="size-4" />
            آگهی فعال
          </span>
        </div>

        <h1 className="text-xl font-black leading-relaxed sm:text-2xl lg:text-3xl">
          {post.title}
        </h1>

        <p className="max-w-3xl text-sm leading-8 text-muted">
          {post.description}
        </p>

        <div className="flex flex-wrap items-center gap-4 border-t border-border pt-4 text-xs text-muted sm:text-sm">
          <span className="flex items-center gap-2">
            <LuCalendarDays className="size-4" />
            تاریخ انتشار: {post.createdAt}
          </span>

          <span>شناسه آگهی: #{post.id}</span>
        </div>
      </div>
    </section>
  );
}

export default PostDetailsHeader;
