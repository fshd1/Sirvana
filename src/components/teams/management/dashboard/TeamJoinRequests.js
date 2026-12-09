import Image from "next/image";
import Link from "next/link";

import { LuInbox, LuCheck, LuX, LuClock } from "react-icons/lu";

import ProfilePanel from "../../../profile/ProfilePanel";
import Button from "../../../ui/Button";

import { TEAM_POSITIONS } from "../../../../constants/TeamPositions";

function TeamJoinRequests({
  requests,
  members,
  maxMembers,
  onAccept,
  onReject,
}) {
  return (
    <ProfilePanel title="درخواست‌های عضویت" icon={LuInbox}>
      {requests.length > 0 ? (
        <div className="flex min-w-0 flex-col gap-4">
          {requests.map((request) => {
            const player = request.player;

            const position = TEAM_POSITIONS.find(
              (item) => item.role === request.role,
            );

            const isOccupied = members.some(
              (member) => member.teamRole === request.role,
            );

            const isAlreadyMember = members.some(
              (member) => member.id === player.id,
            );

            const isFull = members.length >= maxMembers;

            const cannotAccept =
              isOccupied || isAlreadyMember || isFull || !position;

            return (
              <article
                key={request.id}
                className="flex min-w-0 flex-col gap-5 rounded-2xl border border-border bg-surface-elevated/30 p-4 sm:p-5"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <div className="relative size-16 shrink-0 overflow-hidden rounded-2xl border border-border">
                    <Image
                      src={player.avatar}
                      alt={player.username}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <Link
                      href={`/players/${player.id}`}
                      className="truncate text-sm font-bold hover:text-primary"
                    >
                      {player.username}
                    </Link>

                    <span className="text-xs text-muted">
                      {player.mmr.toLocaleString("fa-IR")}
                      {" MMR"}
                    </span>

                    <span className="text-xs text-warning">تأیید نشده</span>
                  </div>

                  <span className="rounded-lg bg-primary/10 px-3 py-2 text-xs text-primary">
                    {position?.label || "نامشخص"}
                  </span>
                </div>

                <p className="wrap-break-word text-sm leading-8 text-muted">
                  {request.message}
                </p>

                <span className="flex items-center gap-2 text-xs text-muted">
                  <LuClock className="size-4" />
                  {request.createdAt}
                </span>

                {cannotAccept && (
                  <p className="rounded-lg border border-warning/20 bg-warning/5 p-3 text-xs leading-7 text-warning">
                    {isAlreadyMember
                      ? "این بازیکن قبلاً عضو تیم شده است."
                      : isFull
                        ? "ظرفیت ترکیب اصلی تکمیل شده است."
                        : isOccupied
                          ? "Position درخواستی در حال حاضر اشغال شده است."
                          : "نقش درخواستی معتبر نیست."}
                  </p>
                )}

                <div className="grid grid-cols-2 gap-3 border-t border-border pt-4">
                  <Button
                    type="button"
                    disabled={cannotAccept}
                    onClick={() => onAccept(request)}
                  >
                    <LuCheck className="size-5" />
                    پذیرش درخواست
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => onReject(request)}
                    className="text-danger"
                  >
                    <LuX className="size-5" />
                    رد درخواست
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="flex min-h-72 flex-col items-center justify-center gap-4 text-center">
          <div className="flex size-20 items-center justify-center rounded-2xl bg-surface-elevated text-muted">
            <LuInbox className="size-9" />
          </div>

          <h3 className="text-base font-bold">درخواست جدیدی وجود ندارد</h3>

          <p className="text-xs leading-7 text-muted">
            درخواست‌های جدید بازیکنان در این بخش نمایش داده خواهند شد.
          </p>
        </div>
      )}
    </ProfilePanel>
  );
}

export default TeamJoinRequests;
