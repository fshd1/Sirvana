import Image from "next/image";
import Link from "next/link";

import { LuUsers, LuShield, LuArrowLeft } from "react-icons/lu";

import ProfilePanel from "../../profile/ProfilePanel";

function TournamentTeams({ tournament, teams = [] }) {
  return (
    <ProfilePanel title="تیم‌های شرکت‌کننده" icon={LuUsers}>
      <div className="mb-5 flex items-center justify-between gap-3 rounded-xl bg-surface-elevated p-4 text-sm">
        <span className="text-muted">تعداد تیم‌های ثبت‌نام‌شده</span>

        <span className="font-bold">
          {tournament.registeredTeams.toLocaleString("fa-IR")}
          {" / "}
          {tournament.maxTeams.toLocaleString("fa-IR")}
        </span>
      </div>

      {teams.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {teams.map((team) => (
            <Link
              key={team.id}
              href={`/teams/${team.id}`}
              className="flex min-w-0 items-center gap-3 rounded-xl border border-border p-3 transition-colors hover:border-primary/40"
            >
              <div className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-surface-elevated">
                {team.logo ? (
                  <Image
                    src={team.logo}
                    alt={team.name}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                ) : (
                  <LuShield className="size-6 text-muted" />
                )}
              </div>

              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <span className="truncate text-sm font-bold">{team.name}</span>

                <span className="text-xs text-muted">
                  {team.membersCount.toLocaleString("fa-IR")}
                  {" بازیکن"}
                </span>
              </div>

              <LuArrowLeft className="size-4 shrink-0 text-muted" />
            </Link>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4 py-10 text-center">
          <LuUsers className="size-12 text-muted" />

          <p className="text-sm text-muted">
            لیست تیم‌های شرکت‌کننده هنوز منتشر نشده است.
          </p>
        </div>
      )}
    </ProfilePanel>
  );
}

export default TournamentTeams;
