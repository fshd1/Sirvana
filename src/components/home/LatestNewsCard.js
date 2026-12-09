import Image from "next/image";
import { LuClock } from "react-icons/lu";
import { formatRelativeTime } from "../../utils/FormatRelativeTime";

function LatestNewsCard({ news, now }) {
  const { title, description, image, createdAt } = news;

  return (
    <article className="flex items-center gap-3 rounded-xl border border-border bg-surface-elevated p-3 transition-colors hover:border-primary/40">
      {/* News image */}
      <div className="relative aspect-square w-24 md:w-32 shrink-0 overflow-hidden rounded-lg">
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 768px) 128px, 96px"
          className="object-cover"
        />
      </div>

      {/* News content */}
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <h3 className="line-clamp-2 text-sm md:text-base font-semibold">
          {title}
        </h3>

        <p className="line-clamp-2 text-xs md:text-sm leading-6 text-muted">
          {description}
        </p>

        <div className="flex items-center gap-1 text-xs text-muted">
          <LuClock className="size-3.5" aria-hidden="true" />

          <time dateTime={createdAt}>{formatRelativeTime(createdAt, now)}</time>
        </div>
      </div>
    </article>
  );
}

export default LatestNewsCard;
