import Image from "next/image";
import Link from "next/link";

import {
  LuArrowLeft,
  LuCalendarDays,
  LuChartNoAxesColumnIncreasing,
  LuShield,
  LuUsers,
} from "react-icons/lu";

import { PLAYER_RANKS } from "../../constants/playerFilters";

function TeamCard({ team }) {
  const rankLabel =
    PLAYER_RANKS.find((rank) => rank.value === team.averageRank)?.label ||
    "نامشخص";

  const capacity = Math.min(
    100,
    Math.max(0, (team.membersCount / team.maxMembers) * 100),
  );

  return (
    <article className="flex min-w-0 flex-col gap-5 rounded-2xl border border-border bg-surface p-4 transition-colors hover:border-primary/40 sm:p-5">
      {/* Team Header */}

      <div className="flex min-w-0 items-center gap-3">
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
          <h2 dir="ltr" className="truncate text-start text-base font-bold">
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

      {/* Recruitment Status */}

      <span
        className={`flex w-fit items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium ${
          team.isRecruiting
            ? "bg-success/10 text-success"
            : "bg-surface-elevated text-muted"
        }`}
      >
        <span className="size-2 rounded-full bg-current" />

        {team.isRecruiting ? "در حال جذب بازیکن" : "جذب بازیکن بسته است"}
      </span>

      <p className="line-clamp-2 min-h-14 text-sm leading-7 text-muted">
        {team.description}
      </p>

      {/* Team Information */}

      <div className="grid grid-cols-2 gap-3">
        <div className="flex min-w-0 flex-col gap-2 rounded-xl border border-border bg-surface-elevated/30 p-3">
          <div className="flex items-center gap-2 text-xs text-muted">
            <LuShield className="size-4 shrink-0 text-primary" />
            میانگین رنک
          </div>

          <span className="truncate text-sm font-bold">{rankLabel}</span>
        </div>

        <div className="flex min-w-0 flex-col gap-2 rounded-xl border border-border bg-surface-elevated/30 p-3">
          <div className="flex items-center gap-2 text-xs text-muted">
            <LuChartNoAxesColumnIncreasing className="size-4 shrink-0 text-success" />
            میانگین MMR
          </div>

          <span className="text-sm font-bold">
            {team.averageMmr.toLocaleString("fa-IR")}
          </span>
        </div>
      </div>

      <span className="text-xs text-warning">
        اطلاعات رنک و MMR تأیید نشده است.
      </span>

      {/* Members Capacity */}

      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-2 text-xs text-muted">
            <LuUsers className="size-4" />
            ترکیب اصلی تیم
          </span>

          <span className="text-xs font-bold">
            {team.membersCount.toLocaleString("fa-IR")}
            {" از "}
            {team.maxMembers.toLocaleString("fa-IR")}
            {" بازیکن"}
          </span>
        </div>

        <div
          role="progressbar"
          aria-label="ظرفیت ترکیب اصلی تیم"
          aria-valuemin={0}
          aria-valuemax={team.maxMembers}
          aria-valuenow={team.membersCount}
          className="h-2 overflow-hidden rounded-full bg-surface-elevated"
        >
          <div
            style={{ width: `${capacity}%` }}
            className={`h-full rounded-full ${
              capacity === 100 ? "bg-success" : "bg-primary"
            }`}
          />
        </div>
      </div>

      {/* Footer */}

      <div className="mt-auto flex flex-col gap-4 border-t border-border pt-4">
        <span className="flex items-center gap-2 text-xs text-muted">
          <LuCalendarDays className="size-4" />
          تأسیس: {team.createdAt}
        </span>

        <Link
          href={`/teams/${team.id}`}
          prefetch={false}
          className="flex h-11 items-center justify-center gap-2 rounded-xl border border-primary/30 bg-primary/5 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          مشاهده تیم
          <LuArrowLeft className="size-4" />
        </Link>
      </div>
    </article>
  );
}

export default TeamCard;
