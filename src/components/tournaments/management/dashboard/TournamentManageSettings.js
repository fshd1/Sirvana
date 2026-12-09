import { LuSettings, LuLock, LuPlay, LuFlag } from "react-icons/lu";

import ProfilePanel from "../../../profile/ProfilePanel";
import Button from "../../../ui/Button";

import { TOURNAMENT_STATUS_CONFIG } from "../../../../constants/tournaments";

import { isPowerOfTwo } from "../../../../utils/tournamentBracket";

function TournamentManageSettings({
  tournament,
  teams,
  matches,
  pendingCount,
  onCloseRegistration,
  onStart,
  onComplete,
}) {
  const status = TOURNAMENT_STATUS_CONFIG[tournament.status];

  const canCloseRegistration =
    tournament.status === "registration" &&
    pendingCount === 0 &&
    teams.length >= 4 &&
    (tournament.format !== "single_elimination" || isPowerOfTwo(teams.length));

  const canStart = tournament.status === "upcoming" && matches.length > 0;

  const canComplete =
    tournament.status === "ongoing" &&
    matches.length > 0 &&
    matches.every((match) => match.status === "completed");

  const actions = [
    {
      title: "بستن ثبت‌نام",
      description:
        "تمام درخواست‌ها باید بررسی شده باشند و تعداد تیم‌های تأییدشده برای فرمت مسابقات معتبر باشد.",
      label: "پایان ثبت‌نام",
      icon: LuLock,
      disabled: !canCloseRegistration,
      onClick: onCloseRegistration,
    },
    {
      title: "شروع مسابقات",
      description: "بعد از قرعه‌کشی و ساخت جدول، مسابقات را آغاز کنید.",
      label: "شروع تورنمنت",
      icon: LuPlay,
      disabled: !canStart,
      onClick: onStart,
    },
    {
      title: "پایان مسابقات",
      description:
        "بعد از ثبت تمام نتایج و تعیین قهرمان، تورنمنت را به پایان برسانید.",
      label: "پایان تورنمنت",
      icon: LuFlag,
      disabled: !canComplete,
      onClick: onComplete,
    },
  ];

  return (
    <ProfilePanel title="تنظیمات تورنمنت" icon={LuSettings}>
      <div className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-surface-elevated p-5">
          <span className="text-sm text-muted">وضعیت فعلی</span>

          <span className="text-sm font-bold text-primary">
            {status?.label || tournament.status}
          </span>
        </div>

        {actions.map(
          ({ title, description, label, icon: Icon, disabled, onClick }) => (
            <div
              key={title}
              className="flex flex-col gap-5 rounded-xl border border-border p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 flex-col gap-3">
                <h3 className="text-sm font-bold">{title}</h3>

                <p className="text-xs leading-7 text-muted">{description}</p>
              </div>

              <Button
                variant="outline"
                disabled={disabled}
                onClick={onClick}
                className="shrink-0"
              >
                <Icon className="size-4" />
                {label}
              </Button>
            </div>
          ),
        )}
      </div>
    </ProfilePanel>
  );
}

export default TournamentManageSettings;
