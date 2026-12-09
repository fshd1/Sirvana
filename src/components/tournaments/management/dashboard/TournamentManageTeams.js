import Image from "next/image";
import Link from "next/link";

import { LuUsers, LuShield, LuTrash2 } from "react-icons/lu";

import ProfilePanel from "../../../profile/ProfilePanel";

function TournamentManageTeams({ teams, canManage, onRemove }) {
  return (
    <ProfilePanel title="تیم‌های پذیرفته‌شده" icon={LuUsers}>
      {teams.length === 0 ? (
        <div className="flex flex-col items-center gap-4 py-12 text-center">
          <LuUsers className="size-12 text-muted" />

          <p className="text-sm text-muted">هنوز هیچ تیمی تأیید نشده است.</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {teams.map((team) => (
            <article
              key={team.id}
              className="flex min-w-0 flex-col gap-4 rounded-xl border border-border p-4"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="relative flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-surface-elevated">
                  {team.logo ? (
                    <Image
                      src={team.logo}
                      alt={team.name}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  ) : (
                    <LuShield className="size-7 text-muted" />
                  )}
                </div>

                <div className="flex min-w-0 flex-col gap-2">
                  <Link
                    href={`/teams/${team.id}`}
                    className="truncate text-sm font-bold hover:text-primary"
                  >
                    {team.name}
                  </Link>

                  <span className="text-xs text-muted">{team.tag}</span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
                <span className="text-xs text-success">ثبت‌نام تأیید شده</span>

                <button
                  type="button"
                  disabled={!canManage}
                  aria-label={`حذف تیم ${team.name}`}
                  onClick={() => onRemove(team.id)}
                  className="rounded-lg p-2 text-danger hover:bg-danger/10 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <LuTrash2 className="size-5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </ProfilePanel>
  );
}

export default TournamentManageTeams;
