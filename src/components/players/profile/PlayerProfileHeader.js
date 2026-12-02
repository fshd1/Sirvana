import Image from "next/image";
import Link from "next/link";

import {
  LuCalendarDays,
  LuChartNoAxesColumnIncreasing,
  LuChevronRight,
  LuShield,
  LuTriangleAlert,
  LuUserRound,
} from "react-icons/lu";

import { PLAYER_RANKS } from "../../../constants/playerFilters";

import PlayerProfileActions from "./PlayerProfileActions";

function PlayerProfileHeader({ player }) {
  const rank = PLAYER_RANKS.find((item) => item.value === player.rank)?.label;

  return (
    <section className="overflow-hidden rounded-2xl border border-border bg-surface">
      <div className="relative isolate flex min-h-64 flex-col justify-between overflow-hidden p-4 sm:min-h-72 sm:p-6 lg:min-h-80">
        {player.cover && (
          <Image
            src={player.cover}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
            loading="eager"
            fetchPriority="high"
          />
        )}

        <div className="absolute inset-0 bg-linear-to-t from-black via-black/60 to-black/20" />

        <Link
          href="/players"
          className="relative z-10 flex w-fit items-center
          gap-2 rounded-lg bg-black/40 px-3 py-2
          text-xs text-white backdrop-blur-sm
          transition-colors hover:bg-black/70 sm:text-sm"
        >
          <LuChevronRight className="size-4" />
          بازگشت به بازیکنان
        </Link>

        <div className="relative z-10 mt-12 flex min-w-0 flex-col items-center gap-4 text-center sm:flex-row sm:text-start">
          <div className="relative flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-primary bg-surface shadow-xl sm:size-28 lg:size-32">
            {player.avatar ? (
              <Image
                src={player.avatar}
                alt=""
                fill
                sizes="128px"
                className="object-cover"
              />
            ) : (
              <LuUserRound className="size-10 text-muted" />
            )}
          </div>

          <div className="flex min-w-0 flex-col gap-3">
            <span className="text-xs font-medium text-white/70">
              بازیکن سیروانا
            </span>

            <h1
              dir="ltr"
              className="break-all text-2xl font-black text-white sm:text-right md:text-3xl lg:text-4xl"
            >
              {player.username}
            </h1>

            {player.joinedAt && (
              <span className="flex items-center justify-center gap-2 text-xs text-white/70 sm:justify-start">
                <LuCalendarDays className="size-4" />
                عضو از{" "}
                {new Date(player.joinedAt).toLocaleDateString("fa-IR", {
                  year: "numeric",
                  month: "long",
                  timeZone: "UTC",
                })}
              </span>
            )}

            {player.isLookingForTeam && (
              <span className="flex items-center justify-center gap-2 text-xs font-medium text-green-400 sm:justify-start">
                <span className="size-2 rounded-full bg-green-400" />
                جویای تیم
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-5 border-t border-border p-4 sm:p-6 xl:flex-row xl:items-center xl:justify-between">
        <div className="grid min-w-0 grid-cols-2 gap-3 sm:gap-6">
          <div className="flex min-w-0 flex-col gap-3 rounded-xl border border-border bg-surface-elevated/50 p-3 sm:min-w-36">
            <span className="flex items-center gap-2 text-xs text-muted">
              <LuShield className="size-4 text-primary" />
              رتبه بازیکن
            </span>

            <strong className="text-lg font-bold">{rank || "مشخص نشده"}</strong>

            <span className="flex w-fit items-center gap-1 rounded-md bg-warning/10 px-2 py-1 text-[10px] text-warning">
              <LuTriangleAlert className="size-3" />
              تأیید نشده
            </span>
          </div>

          <div className="flex min-w-0 flex-col gap-3 rounded-xl border border-border bg-surface-elevated/50 p-3 sm:min-w-36">
            <span className="flex items-center gap-2 text-xs text-muted">
              <LuChartNoAxesColumnIncreasing className="size-4 text-primary" />
              MMR
            </span>

            <strong className="text-lg font-bold">
              {player.mmr?.toLocaleString("fa-IR") ?? "مشخص نشده"}
            </strong>

            <span className="flex w-fit items-center gap-1 rounded-md bg-warning/10 px-2 py-1 text-[10px] text-warning">
              <LuTriangleAlert className="size-3" />
              تأیید نشده
            </span>
          </div>
        </div>

        <PlayerProfileActions />
      </div>
    </section>
  );
}

export default PlayerProfileHeader;
