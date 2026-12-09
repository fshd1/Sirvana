import Image from "next/image";
import Link from "next/link";

import {
  LuUsers,
  LuUserRound,
  LuCrown,
  LuInfo,
  LuCircleCheck,
} from "react-icons/lu";

import ProfilePanel from "../../profile/ProfilePanel";

import { TEAM_POSITIONS } from "../../../constants/TeamPositions";

function RegistrationRoster({ team }) {
  const roster = team.roster;

  return (
    <ProfilePanel title="بررسی ترکیب تیم" icon={LuUsers}>
      <div className="flex flex-col gap-5">
        <div className="flex items-center justify-between gap-3 rounded-xl bg-surface-elevated p-4">
          <span className="text-sm font-bold">{team.name}</span>

          <span className="text-xs font-medium text-muted">
            {roster.length.toLocaleString("fa-IR")}
            {" از ۵ بازیکن"}
          </span>
        </div>

        <div className="flex flex-col gap-3">
          {TEAM_POSITIONS.map((position) => {
            const player = roster.find(
              (item) => item.teamRole === position.role,
            );

            return (
              <div
                key={position.role}
                className="flex min-w-0 items-center gap-3 rounded-xl border border-border p-3 sm:p-4"
              >
                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
                  {position.position}
                </div>

                <div className="relative flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-surface-elevated">
                  {player?.avatar ? (
                    <Image
                      src={player.avatar}
                      alt={player.username}
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  ) : (
                    <LuUserRound className="size-6 text-muted" />
                  )}
                </div>

                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  {player ? (
                    <div className="flex min-w-0 items-center gap-2">
                      <Link
                        href={`/players/${player.id}`}
                        className="truncate text-sm font-bold hover:text-primary"
                      >
                        {player.username}
                      </Link>

                      {player.isCaptain && (
                        <LuCrown
                          aria-label="کاپیتان"
                          className="size-4 shrink-0 text-warning"
                        />
                      )}
                    </div>
                  ) : (
                    <span className="text-sm text-muted">جایگاه خالی</span>
                  )}

                  <span className="text-xs text-muted">{position.label}</span>
                </div>

                {player && (
                  <div className="flex shrink-0 items-center gap-2">
                    <div className="hidden flex-col gap-1 text-end sm:flex">
                      <span className="text-xs font-bold">
                        {player.mmr?.toLocaleString("fa-IR")}
                        {" MMR"}
                      </span>

                      <span className="text-[10px] text-muted">تأییدنشده</span>
                    </div>

                    <LuCircleCheck className="size-5 text-success" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex items-start gap-3 rounded-xl border border-info/20 bg-info/5 p-4">
          <LuInfo className="mt-1 size-5 shrink-0 text-info" />

          <p className="text-xs leading-7 text-muted">
            این ترکیب به‌عنوان بازیکنان اصلی تیم برای ثبت‌نام در مسابقات ارسال
            خواهد شد. تغییر ترکیب پس از ثبت‌نام تابع قوانین برگزارکننده خواهد
            بود.
          </p>
        </div>

        <Link
          href={`/profile/teams/${team.id}`}
          className="w-fit text-sm font-medium text-primary"
        >
          مدیریت ترکیب تیم
        </Link>
      </div>
    </ProfilePanel>
  );
}

export default RegistrationRoster;
