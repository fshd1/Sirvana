import Image from "next/image";
import Link from "next/link";

import {
  LuShield,
  LuArrowRight,
  LuMapPin,
  LuCalendarDays,
} from "react-icons/lu";

import TeamDetailsActions from "./TeamDetailsActions";

function TeamDetailsHeader({ team }) {
  return (
    <section className="flex min-w-0 flex-col gap-4">
      <Link
        href="/teams"
        className="flex w-fit items-center gap-2 text-sm text-muted transition-colors hover:text-primary"
      >
        <LuArrowRight className="size-5" />
        بازگشت به تیم‌ها
      </Link>

      <div className="relative isolate overflow-hidden rounded-3xl border border-border bg-surface">
        {/* Cover */}

        <div className="relative h-44 overflow-hidden bg-surface-elevated sm:h-56 lg:h-72">
          {team.cover ? (
            <Image
              src={team.cover}
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-linear-to-l from-primary/20 via-surface-elevated to-background">
              <LuShield className="absolute -inset-e-8 -top-10 size-72 rotate-12 text-primary/10 lg:size-96" />
            </div>
          )}

          <div className="absolute inset-0 bg-linear-to-t from-surface via-transparent to-transparent" />
        </div>

        {/* Team Information */}

        <div className="relative -mt-14 flex flex-col gap-6 px-5 pb-6 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-end">
            <div className="relative flex size-28 shrink-0 items-center justify-center overflow-hidden rounded-3xl border-4 border-surface bg-surface-elevated text-primary shadow-xl sm:size-36">
              {team.logo ? (
                <Image
                  src={team.logo}
                  alt={`لوگوی ${team.name}`}
                  fill
                  sizes="144px"
                  className="object-cover"
                />
              ) : (
                <LuShield className="size-16" />
              )}
            </div>

            <div className="flex min-w-0 flex-col gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <h1
                  dir="ltr"
                  className="wrap-break-word text-xl font-black sm:text-2xl lg:text-3xl"
                >
                  {team.name}
                </h1>

                <span
                  dir="ltr"
                  className="rounded-lg border border-border bg-surface-elevated px-3 py-1 text-xs font-bold text-muted"
                >
                  [{team.tag}]
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-muted">
                <span className="flex items-center gap-2">
                  <LuMapPin className="size-4" />
                  {team.location || "نامشخص"}
                </span>

                <span className="flex items-center gap-2">
                  <LuCalendarDays className="size-4" />
                  تأسیس: {team.createdAt}
                </span>
              </div>

              <span
                className={`flex w-fit items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium ${
                  team.isRecruiting
                    ? "bg-success/10 text-success"
                    : "bg-surface-elevated text-muted"
                }`}
              >
                <span className="size-2 rounded-full bg-current" />

                {team.isRecruiting
                  ? "در حال جذب بازیکن"
                  : "جذب بازیکن بسته است"}
              </span>
            </div>
          </div>

          <TeamDetailsActions team={team} />
        </div>
      </div>
    </section>
  );
}

export default TeamDetailsHeader;
