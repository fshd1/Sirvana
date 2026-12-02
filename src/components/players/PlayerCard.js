import Image from "next/image";
import Link from "next/link";

import {
  LuChartNoAxesColumnIncreasing,
  LuClock,
  LuShield,
  LuSwords,
  LuUserRound,
} from "react-icons/lu";

import {
  PLAYER_PLAY_TIMES,
  PLAYER_RANKS,
  PLAYER_ROLES,
} from "../../constants/playerFilters";

function PlayerCard({ player }) {
  const role = PLAYER_ROLES.find((item) => item.value === player.role)?.label;

  const rank = PLAYER_RANKS.find((item) => item.value === player.rank)?.label;

  const playTime = PLAYER_PLAY_TIMES.find(
    (item) => item.value === player.playTime,
  )?.label;

  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-primary/50">
      <div className="relative isolate flex min-h-32 items-end overflow-hidden p-4">
        {player.cover && (
          <Image
            src={player.cover}
            alt=""
            fill
            sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-center transition-transform duration-500 motion-safe:group-hover:scale-105"
          />
        )}

        <div className="absolute inset-0 bg-linear-to-t from-black via-black/60 to-transparent" />

        <div className="relative z-10 flex w-full min-w-0 items-center gap-3">
          <div className="relative flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-primary/60 bg-surface-elevated">
            {player.avatar ? (
              <Image
                src={player.avatar}
                alt=""
                fill
                sizes="56px"
                className="object-cover"
              />
            ) : (
              <LuUserRound className="size-6 text-muted" />
            )}
          </div>

          <div className="flex min-w-0 flex-col gap-2">
            <h2
              dir="ltr"
              className="truncate text-right text-base font-bold text-white"
            >
              {player.username}
            </h2>

            {player.isLookingForTeam && (
              <span className="flex items-center gap-1.5 text-xs text-green-400">
                <span className="size-2 shrink-0 rounded-full bg-green-400" />
                جویای تیم
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-4">
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="flex min-w-0 flex-col gap-1.5">
            <span className="flex items-center gap-1.5 text-muted">
              <LuSwords className="size-4 shrink-0" />
              نقش
            </span>

            <span className="font-medium text-foreground">
              {role || "مشخص نشده"}
            </span>
          </div>

          <div className="flex min-w-0 flex-col gap-1.5">
            <span className="flex items-center gap-1.5 text-muted">
              <LuShield className="size-4 shrink-0" />
              رتبه
            </span>

            <span className="font-medium text-foreground">
              {rank || "مشخص نشده"}
            </span>
          </div>

          <div className="flex min-w-0 flex-col gap-1.5">
            <span className="flex items-center gap-1.5 text-muted">
              <LuChartNoAxesColumnIncreasing className="size-4 shrink-0" />
              MMR
            </span>

            <span className="font-medium text-foreground">
              {player.mmr?.toLocaleString("fa-IR") ?? "مشخص نشده"}
            </span>
          </div>

          <div className="flex min-w-0 flex-col gap-1.5">
            <span className="flex items-center gap-1.5 text-muted">
              <LuClock className="size-4 shrink-0" />
              زمان بازی
            </span>

            <span className="font-medium text-foreground">
              {playTime || "مشخص نشده"}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-border pt-3">
          <span className="text-xs text-muted">رتبه و MMR</span>

          <span className="rounded-md bg-warning/10 px-2 py-1 text-[10px] font-medium text-warning">
            تأیید نشده
          </span>
        </div>

        <Link
          href={`/players/${player.id}`}
          prefetch={false}
          className="mt-auto flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-primary text-xs sm:text-sm font-medium text-primary transition-colors hover:bg-primary/10"
        >
          <LuUserRound className="size-4" aria-hidden="true" />
          مشاهده پروفایل
        </Link>
      </div>
    </article>
  );
}

export default PlayerCard;
