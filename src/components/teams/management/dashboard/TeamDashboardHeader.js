import Image from "next/image";
import Link from "next/link";

import {
  LuShield,
  LuArrowRight,
  LuEye,
  LuPencil,
  LuUsers,
} from "react-icons/lu";

const membershipLabels = {
  owner: "مالک تیم",
  captain: "کاپیتان تیم",
  member: "عضو تیم",
};

function TeamDashboardHeader({ team, membersCount }) {
  const isOwner = team.membershipRole === "owner";

  return (
    <header className="flex min-w-0 flex-col gap-5">
      <Link
        href="/profile/teams"
        className="flex w-fit items-center gap-2 text-sm text-muted transition-colors hover:text-primary"
      >
        <LuArrowRight className="size-5" />
        بازگشت به تیم‌های من
      </Link>

      <div className="flex min-w-0 flex-col gap-6 rounded-2xl border border-border bg-surface p-5 lg:flex-row lg:items-center lg:justify-between lg:p-6">
        <div className="flex min-w-0 items-center gap-4">
          <div className="relative flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-primary/20 bg-primary/10 text-primary">
            {team.logo ? (
              <Image
                src={team.logo}
                alt={`لوگوی ${team.name}`}
                fill
                sizes="80px"
                className="object-cover"
              />
            ) : (
              <LuShield className="size-10" />
            )}
          </div>

          <div className="flex min-w-0 flex-col gap-3">
            <h1
              dir="ltr"
              className="truncate text-start text-lg font-black lg:text-2xl"
            >
              {team.name}
            </h1>

            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-primary/10 px-3 py-1.5 text-xs text-primary">
                {membershipLabels[team.membershipRole]}
              </span>

              <span className="flex items-center gap-2 text-xs text-muted">
                <LuUsers className="size-4" />

                {membersCount.toLocaleString("fa-IR")}
                {" از "}
                {team.maxMembers.toLocaleString("fa-IR")}
                {" بازیکن"}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href={`/teams/${team.id}`}
            className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-border px-4 text-xs hover:text-primary lg:flex-none"
          >
            <LuEye className="size-4" />
            پروفایل عمومی
          </Link>

          {isOwner && (
            <Link
              href={`/teams/${team.id}/edit`}
              className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-xs font-medium text-primary-foreground hover:bg-primary-hover lg:flex-none"
            >
              <LuPencil className="size-4" />
              ویرایش تیم
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

export default TeamDashboardHeader;
