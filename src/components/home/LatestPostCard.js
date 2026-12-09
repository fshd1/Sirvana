import Image from "next/image";
import { LuClock, LuUserRound } from "react-icons/lu";
import { formatRelativeTime } from "../../utils/FormatRelativeTime";

const postTypes = {
  LFT: {
    badge:
      "bg-green-500/15 border-green-500/30 text-green-600 dark:text-green-400",
    title: "text-green-600 dark:text-green-400",
  },
  LFP: {
    badge:
      "bg-purple-500/15 border-purple-500/30 text-purple-600 dark:text-purple-400",
    title: "text-purple-600 dark:text-purple-400",
  },
};

const defaultStyle = {
  badge: "bg-surface border-border text-muted",
  title: "text-foreground",
};

function LatestPostCard({ post, now }) {
  const { type, title, description, avatar, createdAt } = post;

  const styles = postTypes[type] ?? defaultStyle;

  return (
    <article className="flex items-center gap-3 rounded-xl border border-border bg-surface-elevated/50 p-3 transition-colors hover:border-primary/40">
      {/* Avatar */}
      <div className="relative flex size-12 md:size-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-surface">
        {avatar ? (
          <Image
            src={avatar}
            alt=""
            fill
            sizes="(min-width: 768px) 64px, 48px"
            className="object-cover"
          />
        ) : (
          <LuUserRound className="size-6 text-muted" aria-hidden="true" />
        )}
      </div>

      {/* Post Content */}
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        {/* Title & Badge */}
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`shrink-0 rounded-lg border px-2.5 py-1 text-xs font-semibold ${styles.badge}`}
          >
            {type}
          </span>

          <h3
            className={`text-xs sm:text-sm md:text-base font-semibold ${styles.title}`}
          >
            {title} ({type})
          </h3>
        </div>

        {/* Description */}
        <p className="line-clamp-2 text-xs md:text-sm leading-relaxed text-foreground/80">
          {description}
        </p>

        {/* Mobile Time */}
        <div className="flex items-center gap-1 text-[10px] text-muted sm:hidden">
          <LuClock className="size-3.5 shrink-0" aria-hidden="true" />

          <time dateTime={createdAt}>{formatRelativeTime(createdAt, now)}</time>
        </div>
      </div>

      {/* Desktop Time */}
      <div className="hidden sm:flex shrink-0 items-center gap-1.5 text-xs text-muted">
        <LuClock className="size-4" aria-hidden="true" />

        <time dateTime={createdAt} className="whitespace-nowrap">
          {formatRelativeTime(createdAt, now)}
        </time>
      </div>
    </article>
  );
}

export default LatestPostCard;
