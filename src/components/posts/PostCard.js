import Image from "next/image";
import Link from "next/link";

import {
  LuArrowLeft,
  LuCalendarDays,
  LuClock,
  LuGamepad2,
  LuShield,
  LuUserRound,
  LuUsers,
} from "react-icons/lu";

import {
  PLAYER_PLAY_TIMES,
  PLAYER_RANKS,
  PLAYER_ROLES,
} from "../../constants/playerFilters";

function getLabel(options, value) {
  return options.find((option) => option.value === value)?.label || value;
}

function PostCard({ post }) {
  const isLft = post.type === "lft";

  const details = [
    {
      icon: LuShield,
      label: isLft ? "رنک بازیکن" : "رنک مورد نیاز",
      value: getLabel(PLAYER_RANKS, post.rank),
    },
    {
      icon: LuGamepad2,
      label: isLft ? "نقش بازیکن" : "نقش مورد نیاز",
      value: getLabel(PLAYER_ROLES, post.role),
    },
    {
      icon: LuClock,
      label: "زمان بازی",
      value: getLabel(PLAYER_PLAY_TIMES, post.playTime),
    },
  ];

  return (
    <article
      className="flex min-w-0 flex-col gap-5
    rounded-2xl border border-border bg-surface
    p-4 transition-colors hover:border-primary/40
    sm:p-5"
    >
      <div className="flex items-start gap-3">
        <div
          className="relative size-14 shrink-0
        overflow-hidden rounded-xl border border-border"
        >
          <Image
            src={post.avatar}
            alt={post.username}
            fill
            sizes="56px"
            className="object-cover"
          />
        </div>

        <div
          className="flex min-w-0 flex-1
        flex-col gap-2"
        >
          <span className="truncate text-sm font-bold">{post.username}</span>

          <div
            className="flex items-center gap-1.5
          text-xs text-muted"
          >
            <LuCalendarDays className="size-3.5" />
            {post.createdAt}
          </div>
        </div>

        <span
          className={`flex shrink-0 items-center gap-1.5
          rounded-lg border px-2.5 py-1.5
          text-xs font-bold ${
            isLft
              ? "border-success/20 bg-success/10 text-success"
              : "border-info/20 bg-info/10 text-info"
          }`}
        >
          {isLft ? (
            <LuUserRound className="size-3.5" />
          ) : (
            <LuUsers className="size-3.5" />
          )}

          {isLft ? "LFT" : "LFP"}
        </span>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="text-base font-bold leading-7">{post.title}</h3>

        <p
          className="line-clamp-2 text-sm
        leading-7 text-muted"
        >
          {post.description}
        </p>
      </div>

      <div
        className="grid grid-cols-2 gap-2
      sm:grid-cols-3"
      >
        {details.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="flex min-w-0 flex-col gap-2
              rounded-xl border border-border
              bg-surface-elevated/50 p-3"
            >
              <div
                className="flex items-center
              gap-1.5 text-xs text-muted"
              >
                <Icon className="size-4 shrink-0" />
                {item.label}
              </div>

              <span
                className="text-xs font-bold
              wrap-break-word sm:text-sm"
              >
                {item.value}
              </span>
            </div>
          );
        })}
      </div>

      <div
        className="mt-auto flex flex-wrap
      items-center justify-between gap-3
      border-t border-border pt-4"
      >
        <div className="flex flex-col gap-1">
          <span className="text-xs text-muted">
            {isLft ? "MMR بازیکن" : "MMR مورد نیاز"}
          </span>

          <span className="text-sm font-bold">
            {post.mmr.toLocaleString("fa-IR")}
          </span>

          <span className="text-[10px] text-warning">تأیید نشده</span>
        </div>

        <Link
          href={`/posts/${post.id}`}
          prefetch={false}
          className="flex items-center gap-2
          rounded-lg border border-primary/30
          bg-primary/5 px-4 py-2.5 text-xs
          font-medium text-primary transition-colors
          hover:bg-primary/10"
        >
          مشاهده آگهی
          <LuArrowLeft className="size-4" />
        </Link>
      </div>
    </article>
  );
}

export default PostCard;
