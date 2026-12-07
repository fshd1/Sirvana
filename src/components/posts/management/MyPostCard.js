import Link from "next/link";

import {
  LuCalendarDays,
  LuCircleCheck,
  LuCirclePause,
  LuClock,
  LuExternalLink,
  LuEye,
  LuPencil,
  LuPower,
  LuTrash2,
  LuUsers,
} from "react-icons/lu";

const statusConfig = {
  active: {
    label: "فعال",
    icon: LuCircleCheck,
    color: "bg-success/10 text-success",
  },
  inactive: {
    label: "غیرفعال",
    icon: LuCirclePause,
    color: "bg-surface-elevated text-muted",
  },
  expired: {
    label: "منقضی‌شده",
    icon: LuClock,
    color: "bg-warning/10 text-warning",
  },
};

function MyPostCard({ post, onToggleStatus, onDelete }) {
  const status = statusConfig[post.status];
  const StatusIcon = status.icon;

  const isActive = post.status === "active";
  const isExpired = post.status === "expired";
  const isLft = post.type === "lft";

  return (
    <article
      className="flex min-w-0 flex-col
    gap-5 rounded-2xl border border-border
    bg-surface p-4 transition-colors
    hover:border-primary/30 sm:p-5"
    >
      {/* Post Information */}

      <div className="flex min-w-0 flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded-lg px-3 py-1.5
            text-xs font-bold ${
              isLft ? "bg-success/10 text-success" : "bg-info/10 text-info"
            }`}
          >
            {isLft ? "LFT" : "LFP"}
          </span>

          <span
            className={`flex items-center gap-1.5
          rounded-lg px-3 py-1.5 text-xs
          font-medium ${status.color}`}
          >
            <StatusIcon className="size-4" />
            {status.label}
          </span>
        </div>

        <Link
          href={`/posts/${post.id}`}
          prefetch={false}
          className="wrap-break-word text-base
          font-bold leading-7 transition-colors
          hover:text-primary"
        >
          {post.title}
        </Link>

        <p
          className="line-clamp-2 wrap-break-word
        text-sm leading-7 text-muted"
        >
          {post.description}
        </p>

        <div
          className="flex items-center gap-2
        text-xs text-muted"
        >
          <LuCalendarDays className="size-4" />
          تاریخ انتشار: {post.createdAt}
        </div>
      </div>

      {/* Post Stats */}

      <div className="grid grid-cols-2 gap-3">
        <div
          className="flex items-center gap-3
        rounded-xl border border-border
        bg-surface-elevated/30 p-3"
        >
          <LuEye className="size-5 shrink-0 text-info" />

          <div className="flex min-w-0 flex-col gap-1">
            <span className="text-xs text-muted">بازدید</span>

            <span className="font-bold">
              {post.views.toLocaleString("fa-IR")}
            </span>
          </div>
        </div>

        <div
          className="flex items-center gap-3
        rounded-xl border border-border
        bg-surface-elevated/30 p-3"
        >
          <LuUsers
            className="size-5
          shrink-0 text-success"
          />

          <div className="flex min-w-0 flex-col gap-1">
            <span className="text-xs text-muted">درخواست همکاری</span>

            <span className="font-bold">
              {post.requestsCount.toLocaleString("fa-IR")}
            </span>
          </div>
        </div>
      </div>

      {/* Actions */}

      <div
        className="mt-auto grid grid-cols-2
      gap-2 border-t border-border pt-4"
      >
        <Link
          href={`/posts/${post.id}`}
          prefetch={false}
          className="flex min-h-10 items-center
          justify-center gap-2 rounded-xl
          border border-border px-3 py-2
          text-xs transition-colors
          hover:border-primary hover:text-primary"
        >
          <LuExternalLink className="size-4" />
          مشاهده
        </Link>

        <Link
          href={`/posts/${post.id}/edit`}
          prefetch={false}
          className="flex min-h-10 items-center
          justify-center gap-2 rounded-xl
          border border-border px-3 py-2
          text-xs transition-colors
          hover:border-primary hover:text-primary"
        >
          <LuPencil className="size-4" />
          ویرایش
        </Link>

        <button
          type="button"
          disabled={isExpired}
          onClick={() => onToggleStatus(post.id)}
          className={`flex min-h-10 items-center
          justify-center gap-2 rounded-xl
          border px-3 py-2 text-xs
          transition-colors disabled:opacity-40 ${
            isActive
              ? "border-warning/20 bg-warning/5 text-warning hover:bg-warning/10"
              : "border-success/20 bg-success/5 text-success hover:bg-success/10"
          }`}
        >
          <LuPower className="size-4" />

          {isActive ? "غیرفعال کردن" : "فعال کردن"}
        </button>

        <button
          type="button"
          onClick={() => onDelete(post)}
          className="flex min-h-10 items-center
          justify-center gap-2 rounded-xl
          border border-danger/20 bg-danger/5
          px-3 py-2 text-xs text-danger
          transition-colors hover:bg-danger/10"
        >
          <LuTrash2 className="size-4" />
          حذف آگهی
        </button>
      </div>

      {isExpired && (
        <p className="text-xs leading-6 text-warning">
          مدت اعتبار این آگهی به پایان رسیده است.
        </p>
      )}
    </article>
  );
}

export default MyPostCard;
