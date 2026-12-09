import Image from "next/image";
import Link from "next/link";

import {
  LuCircleCheck,
  LuLock,
  LuPlus,
  LuShield,
  LuUsers,
} from "react-icons/lu";

import ProfilePanel from "../../profile/ProfilePanel";

import { getTeamRegistrationError } from "../../../utils/tournament";

function RegistrationTeamSelector({
  teams,
  tournamentId,
  registrations,
  selectedTeamId,
  onSelect,
}) {
  return (
    <ProfilePanel title="انتخاب تیم" icon={LuShield}>
      <div className="flex flex-col gap-5">
        <p className="text-sm leading-8 text-muted">
          تیمی که قصد دارید با آن در مسابقات شرکت کنید را انتخاب کنید.
        </p>

        {teams.length > 0 ? (
          <div className="flex flex-col gap-3">
            {teams.map((team) => {
              const error = getTeamRegistrationError({
                team,
                roster: team.roster,
                registrations,
                tournamentId,
              });

              const isSelected = String(selectedTeamId) === String(team.id);

              return (
                <button
                  key={team.id}
                  type="button"
                  disabled={Boolean(error)}
                  aria-pressed={isSelected}
                  onClick={() => onSelect(team.id)}
                  className={`flex min-w-0 items-center gap-4 rounded-xl border p-4 text-start transition-colors ${
                    error
                      ? "cursor-not-allowed border-border bg-surface-elevated/30 opacity-60"
                      : isSelected
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/40"
                  }`}
                >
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

                  <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <span className="truncate text-sm font-bold">
                      {team.name}
                    </span>

                    <span className="flex items-center gap-2 text-xs text-muted">
                      <LuUsers className="size-4" />

                      {team.roster.length.toLocaleString("fa-IR")}
                      {" از ۵ بازیکن"}
                    </span>

                    <span
                      className={`text-xs leading-6 ${
                        error ? "text-muted" : "text-success"
                      }`}
                    >
                      {error || "واجد شرایط ثبت‌نام"}
                    </span>
                  </div>

                  {error ? (
                    <LuLock className="size-5 shrink-0 text-muted" />
                  ) : isSelected ? (
                    <LuCircleCheck className="size-6 shrink-0 text-primary" />
                  ) : (
                    <span className="size-5 shrink-0 rounded-full border border-border" />
                  )}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4 rounded-xl border border-dashed border-border py-10 text-center">
            <LuShield className="size-12 text-muted" />

            <p className="text-sm text-muted">هنوز عضو هیچ تیمی نیستید.</p>
          </div>
        )}

        <div className="flex flex-wrap gap-3 border-t border-border pt-4">
          <Link
            href="/teams/create"
            className="flex items-center gap-2 text-sm font-medium text-primary"
          >
            <LuPlus className="size-4" />
            ساخت تیم جدید
          </Link>

          <Link
            href="/profile/teams"
            className="text-sm text-muted hover:text-primary"
          >
            مدیریت تیم‌های من
          </Link>
        </div>
      </div>
    </ProfilePanel>
  );
}

export default RegistrationTeamSelector;
