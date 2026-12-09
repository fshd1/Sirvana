import Image from "next/image";
import Link from "next/link";

import {
  LuUsers,
  LuCrown,
  LuTrash2,
  LuUserRound,
  LuLock,
} from "react-icons/lu";

import ProfilePanel from "../../../profile/ProfilePanel";

import { TEAM_POSITIONS } from "../../../../constants/TeamPositions";

function TeamManageMembers({
  members,
  isOwner,
  canManage,
  onChangeRole,
  onSetCaptain,
  onRemove,
}) {
  return (
    <ProfilePanel title="مدیریت ترکیب اصلی" icon={LuUsers}>
      <div className="flex min-w-0 flex-col gap-4">
        {TEAM_POSITIONS.map((position) => {
          const member = members.find(
            (item) => item.teamRole === position.role,
          );

          return (
            <article
              key={position.role}
              className="flex min-w-0 flex-col gap-4 rounded-xl border border-border bg-surface-elevated/30 p-4 xl:flex-row xl:items-center xl:justify-between"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex w-20 shrink-0 flex-col items-center gap-2">
                  <span
                    dir="ltr"
                    className="rounded-md bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary"
                  >
                    POS {position.position}
                  </span>

                  <span className="text-center text-xs text-muted">
                    {position.label}
                  </span>
                </div>

                {member ? (
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="relative size-14 shrink-0 overflow-hidden rounded-xl border border-border">
                      <Image
                        src={member.avatar}
                        alt={member.username}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>

                    <div className="flex min-w-0 flex-col gap-2">
                      <Link
                        href={`/players/${member.id}`}
                        className="truncate text-sm font-bold hover:text-primary"
                      >
                        {member.username}
                      </Link>

                      <span className="text-xs text-muted">
                        {member.mmr.toLocaleString("fa-IR")}
                        {" MMR"}
                      </span>

                      {member.isCaptain && (
                        <span className="flex items-center gap-1 text-xs text-warning">
                          <LuCrown className="size-4" />
                          کاپیتان
                        </span>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-3 text-muted">
                    <div className="flex size-14 shrink-0 items-center justify-center rounded-xl border border-dashed border-border">
                      <LuUserRound className="size-6" />
                    </div>

                    <span className="text-sm">جایگاه خالی</span>
                  </div>
                )}
              </div>

              {member && canManage && (
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    aria-label={`نقش ${member.username}`}
                    value={member.teamRole}
                    onChange={(event) =>
                      onChangeRole(member.id, event.target.value)
                    }
                    className="h-10 min-w-0 flex-1 rounded-lg border border-border bg-surface px-3 text-xs xl:flex-none"
                  >
                    {TEAM_POSITIONS.map((item) => (
                      <option key={item.role} value={item.role}>
                        {item.label}
                      </option>
                    ))}
                  </select>

                  {isOwner && !member.isCaptain && (
                    <button
                      type="button"
                      onClick={() => onSetCaptain(member)}
                      className="flex h-10 items-center gap-2 rounded-lg border border-warning/20 bg-warning/5 px-3 text-xs text-warning hover:bg-warning/10"
                    >
                      <LuCrown className="size-4" />
                      تعیین کاپیتان
                    </button>
                  )}

                  {!member.isProtected && !member.isCaptain && (
                    <button
                      type="button"
                      aria-label={`حذف ${member.username}`}
                      onClick={() => onRemove(member)}
                      className="flex size-10 items-center justify-center rounded-lg border border-danger/20 bg-danger/5 text-danger hover:bg-danger/10"
                    >
                      <LuTrash2 className="size-4" />
                    </button>
                  )}

                  {(member.isProtected || member.isCaptain) && (
                    <span
                      title="این عضو قابل حذف نیست"
                      className="flex size-10 items-center justify-center rounded-lg border border-border text-muted"
                    >
                      <LuLock className="size-4" />
                    </span>
                  )}
                </div>
              )}
            </article>
          );
        })}

        {canManage && (
          <p className="text-xs leading-7 text-muted">
            در صورت انتخاب یک Position اشغال‌شده، نقش دو بازیکن با یکدیگر
            جابه‌جا خواهد شد.
          </p>
        )}
      </div>
    </ProfilePanel>
  );
}

export default TeamManageMembers;
