import Image from "next/image";
import Link from "next/link";

import { LuClipboardList, LuShield, LuCheck, LuX } from "react-icons/lu";

import ProfilePanel from "../../../profile/ProfilePanel";
import Button from "../../../ui/Button";

const registrationLabels = {
  pending: "در انتظار بررسی",
  approved: "تأیید شده",
  rejected: "رد شده",
  cancelled: "لغو شده",
};

const registrationColors = {
  pending: "bg-warning/10 text-warning",
  approved: "bg-success/10 text-success",
  rejected: "bg-danger/10 text-danger",
  cancelled: "bg-surface-elevated text-muted",
};

function TournamentManageRegistrations({
  registrations,
  canManage,
  isFull,
  onApprove,
  onReject,
}) {
  return (
    <ProfilePanel title="درخواست‌های ثبت‌نام" icon={LuClipboardList}>
      {registrations.length === 0 ? (
        <div className="flex flex-col items-center gap-4 py-12 text-center">
          <LuClipboardList className="size-12 text-muted" />

          <p className="text-sm text-muted">هنوز درخواستی ثبت نشده است.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {registrations.map((registration) => {
            const team = registration.team;

            return (
              <article
                key={registration.id}
                className="flex min-w-0 flex-col gap-4 rounded-xl border border-border p-4 sm:flex-row sm:items-center"
              >
                <div className="flex min-w-0 flex-1 items-center gap-4">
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

                    <span className="text-xs text-muted">
                      {team.membersCount.toLocaleString("fa-IR")}
                      {" بازیکن"}
                    </span>
                  </div>
                </div>

                <span
                  className={`w-fit rounded-lg px-3 py-2 text-xs ${
                    registrationColors[registration.status] ??
                    "bg-surface-elevated text-muted"
                  }`}
                >
                  {registrationLabels[registration.status] ||
                    registration.status}
                </span>

                {registration.status === "pending" && (
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      disabled={!canManage || isFull || team.membersCount !== 5}
                      onClick={() => onApprove(registration.id)}
                    >
                      <LuCheck className="size-4" />
                      تأیید
                    </Button>

                    <Button
                      size="sm"
                      variant="danger"
                      disabled={!canManage}
                      onClick={() => onReject(registration.id)}
                    >
                      <LuX className="size-4" />
                      رد
                    </Button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {isFull && (
        <p className="mt-4 text-xs text-warning">
          ظرفیت مسابقات تکمیل شده است.
        </p>
      )}

      {!canManage && (
        <p className="mt-4 text-xs text-muted">
          مدیریت درخواست‌ها در وضعیت فعلی امکان‌پذیر نیست.
        </p>
      )}
    </ProfilePanel>
  );
}

export default TournamentManageRegistrations;
