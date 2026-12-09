import Image from "next/image";
import Link from "next/link";

import {
  LuShield,
  LuCrown,
  LuUsers,
  LuUserRound,
  LuSettings,
  LuEye,
  LuInbox,
  LuPencil,
} from "react-icons/lu";

const membershipConfig = {
  owner: {
    label: "مالک تیم",
    icon: LuCrown,
    color: "bg-warning/10 text-warning",
  },
  captain: {
    label: "کاپیتان تیم",
    icon: LuShield,
    color: "bg-info/10 text-info",
  },
  member: {
    label: "عضو تیم",
    icon: LuUserRound,
    color: "bg-success/10 text-success",
  },
};

function MyTeamCard({ team }) {
  const membership =
    membershipConfig[team.membershipRole] || membershipConfig.member;

  const MembershipIcon = membership.icon;

  const isOwner = team.membershipRole === "owner";

  const canManage = isOwner || team.membershipRole === "captain";

  const capacity = Math.min(100, (team.membersCount / team.maxMembers) * 100);

  return (
    <article className="flex min-w-0 flex-col gap-5 rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-primary/30">
      {/* Team Identity */}

      <div className="flex min-w-0 items-center gap-4">
        <div className="relative flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-primary/20 bg-primary/10 text-primary">
          {team.logo ? (
            <Image
              src={team.logo}
              alt={`لوگوی ${team.name}`}
              fill
              sizes="64px"
              className="object-cover"
            />
          ) : (
            <LuShield className="size-8" />
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <h2 dir="ltr" className="truncate text-start font-bold">
            {team.name}
          </h2>

          <span
            dir="ltr"
            className="w-fit rounded-md bg-surface-elevated px-2 py-1 text-xs text-muted"
          >
            [{team.tag}]
          </span>
        </div>
      </div>

      {/* Membership Role */}

      <div className="flex flex-wrap gap-2">
        <span
          className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium ${membership.color}`}
        >
          <MembershipIcon className="size-4" />
          {membership.label}
        </span>

        <span
          className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs ${
            team.isRecruiting
              ? "bg-success/10 text-success"
              : "bg-surface-elevated text-muted"
          }`}
        >
          <span className="size-2 rounded-full bg-current" />

          {team.isRecruiting ? "در حال جذب" : "عضوگیری بسته"}
        </span>
      </div>

      <p className="line-clamp-2 min-h-14 text-sm leading-7 text-muted">
        {team.description}
      </p>

      {/* Team Capacity */}

      <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface-elevated/30 p-4">
        <div className="flex items-center justify-between gap-3 text-xs">
          <span className="flex items-center gap-2 text-muted">
            <LuUsers className="size-4" />
            ترکیب اصلی
          </span>

          <span className="font-bold">
            {team.membersCount.toLocaleString("fa-IR")}
            {" از "}
            {team.maxMembers.toLocaleString("fa-IR")}
          </span>
        </div>

        <div
          role="progressbar"
          aria-label="ظرفیت تیم"
          aria-valuemin={0}
          aria-valuemax={team.maxMembers}
          aria-valuenow={team.membersCount}
          className="h-2 overflow-hidden rounded-full bg-surface-elevated"
        >
          <div
            style={{ width: `${capacity}%` }}
            className="h-full rounded-full bg-primary"
          />
        </div>
      </div>

      {/* Pending Requests */}

      {canManage && team.pendingRequests > 0 && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-info/20 bg-info/5 p-3 text-xs text-info">
          <span className="flex items-center gap-2">
            <LuInbox className="size-5 shrink-0" />
            درخواست‌های در انتظار بررسی
          </span>

          <span className="rounded-lg bg-info/10 px-3 py-1 font-bold">
            {team.pendingRequests.toLocaleString("fa-IR")}
          </span>
        </div>
      )}

      {/* Actions */}

      <div className="mt-auto grid grid-cols-2 gap-3 border-t border-border pt-4">
        <Link
          href={`/teams/${team.id}`}
          prefetch={false}
          className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border px-2 text-xs transition-colors hover:border-primary hover:text-primary"
        >
          <LuEye className="size-4 shrink-0" />
          مشاهده تیم
        </Link>

        <Link
          href={`/profile/teams/${team.id}`}
          prefetch={false}
          className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-2 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
        >
          <LuSettings className="size-4 shrink-0" />

          {canManage ? "مدیریت تیم" : "جزئیات عضویت"}
        </Link>

        {isOwner && (
          <Link
            href={`/teams/${team.id}/edit`}
            prefetch={false}
            className="col-span-2 flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border text-xs transition-colors hover:border-primary hover:text-primary"
          >
            <LuPencil className="size-4" />
            ویرایش اطلاعات تیم
          </Link>
        )}
      </div>
    </article>
  );
}

export default MyTeamCard;
