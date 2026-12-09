import Image from "next/image";
import Link from "next/link";

import { LuArrowRight, LuEye, LuPencil } from "react-icons/lu";

import { TOURNAMENT_STATUS_CONFIG } from "../../../../constants/tournaments";

function TournamentDashboardHeader({ tournament }) {
  const status = TOURNAMENT_STATUS_CONFIG[tournament.status];

  const canEdit = ["registration", "upcoming"].includes(tournament.status);

  return (
    <div className="flex flex-col gap-5">
      <Link
        href="/profile/tournaments"
        className="flex w-fit items-center gap-2 text-sm text-muted hover:text-primary"
      >
        <LuArrowRight className="size-5" />
        بازگشت به تورنمنت‌های من
      </Link>

      <div className="relative isolate flex min-h-64 flex-col justify-end gap-6 overflow-hidden rounded-2xl bg-[#151925] p-5 text-white sm:p-8">
        {tournament.image && (
          <Image
            src={tournament.image}
            alt={tournament.title}
            fill
            sizes="100vw"
            className="-z-10 object-cover"
          />
        )}

        <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/95 via-black/60 to-black/20" />

        <span className="w-fit rounded-lg bg-white/10 px-3 py-2 text-xs backdrop-blur-md">
          پنل برگزارکننده
        </span>

        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex min-w-0 flex-col gap-4">
            <h1 className="text-xl font-black sm:text-3xl">
              {tournament.title}
            </h1>

            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="rounded-lg bg-white/10 px-3 py-2">
                {status?.label || tournament.status}
              </span>

              <span>Dota 2 • 5vs5</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href={`/tournaments/${tournament.id}`}
              className="flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-xs hover:bg-white/20"
            >
              <LuEye className="size-5" />
              مشاهده تورنمنت
            </Link>

            {canEdit && (
              <Link
                href={`/tournaments/${tournament.id}/edit`}
                className="flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-xs font-bold text-primary-foreground"
              >
                <LuPencil className="size-4" />
                ویرایش
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TournamentDashboardHeader;
