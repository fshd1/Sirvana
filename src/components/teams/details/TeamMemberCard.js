import Image from "next/image";
import Link from "next/link";

import { LuCrown, LuUserRound, LuArrowLeft } from "react-icons/lu";

import { PLAYER_RANKS } from "../../../constants/playerFilters";

function TeamMemberCard({ position, member }) {
  const rankLabel = PLAYER_RANKS.find(
    (rank) => rank.value === member?.rank,
  )?.label;

  return (
    <article
      className={`flex min-w-0 flex-col gap-4 rounded-2xl border p-4 ${
        member
          ? "border-border bg-surface-elevated/30"
          : "border-dashed border-border bg-background/30"
      }`}
    >
      {/* Position */}

      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          dir="ltr"
          className="rounded-md bg-primary/10 px-2 py-1 text-xs font-bold text-primary"
        >
          POS {position.position}
        </span>

        {member?.isCaptain && (
          <span className="flex items-center gap-1 rounded-md bg-warning/10 px-2 py-1 text-xs text-warning">
            <LuCrown className="size-4" />
            کاپیتان
          </span>
        )}
      </div>

      <h3 className="text-sm font-bold">{position.label}</h3>

      {member ? (
        <>
          <div className="flex flex-col items-center gap-3">
            <div className="relative size-20 overflow-hidden rounded-2xl border border-border">
              <Image
                src={member.avatar}
                alt={member.username}
                fill
                sizes="80px"
                className="object-cover"
              />
            </div>

            <span
              dir="ltr"
              className="w-full truncate text-center text-sm font-bold"
            >
              {member.username}
            </span>

            <span className="text-xs text-muted">{rankLabel || "نامشخص"}</span>

            <span className="text-sm font-bold">
              {member.mmr.toLocaleString("fa-IR")} MMR
            </span>

            <span className="text-xs text-warning">تأیید نشده</span>
          </div>

          <Link
            href={`/players/${member.id}`}
            prefetch={false}
            className="mt-auto flex h-10 items-center justify-center gap-2 rounded-xl border border-border text-xs transition-colors hover:border-primary hover:text-primary"
          >
            پروفایل بازیکن
            <LuArrowLeft className="size-4" />
          </Link>
        </>
      ) : (
        <div className="flex min-h-52 flex-1 flex-col items-center justify-center gap-4 text-center">
          <div className="flex size-20 items-center justify-center rounded-2xl border border-dashed border-border bg-surface-elevated text-muted">
            <LuUserRound className="size-9" />
          </div>

          <span className="text-sm font-medium text-muted">جایگاه خالی</span>

          <span className="text-xs leading-6 text-muted">
            هنوز بازیکنی برای این نقش ثبت نشده است.
          </span>
        </div>
      )}
    </article>
  );
}

export default TeamMemberCard;
