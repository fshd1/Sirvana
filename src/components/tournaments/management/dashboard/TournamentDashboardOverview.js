import {
  LuUsers,
  LuClock,
  LuGamepad2,
  LuTrophy,
  LuActivity,
  LuCalendarDays,
} from "react-icons/lu";

import ProfilePanel from "../../../profile/ProfilePanel";

import {
  formatTournamentDate,
  formatTournamentPrice,
} from "../../../../utils/tournament";

function TournamentDashboardOverview({
  tournament,
  approvedTeams,
  pendingCount,
  matches,
}) {
  const completedMatches = matches.filter(
    (match) => match.status === "completed",
  ).length;

  const capacityPercent = Math.min(
    100,
    (approvedTeams.length / tournament.maxTeams) * 100,
  );

  const stats = [
    {
      label: "تیم‌های تأییدشده",
      value: approvedTeams.length,
      icon: LuUsers,
      color: "bg-success/10 text-success",
    },
    {
      label: "درخواست‌های در انتظار",
      value: pendingCount,
      icon: LuClock,
      color: "bg-warning/10 text-warning",
    },
    {
      label: "تعداد مسابقات",
      value: matches.length,
      icon: LuGamepad2,
      color: "bg-primary/10 text-primary",
    },
    {
      label: "مسابقات پایان‌یافته",
      value: completedMatches,
      icon: LuTrophy,
      color: "bg-info/10 text-info",
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div
            key={label}
            className="flex min-w-0 flex-col gap-4 rounded-2xl border border-border bg-surface p-4 sm:p-5"
          >
            <div
              className={`flex size-12 items-center justify-center rounded-xl ${color}`}
            >
              <Icon className="size-6" />
            </div>

            <span className="text-3xl font-black">
              {value.toLocaleString("fa-IR")}
            </span>

            <span className="text-xs leading-6 text-muted">{label}</span>
          </div>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <ProfilePanel title="وضعیت ثبت‌نام" icon={LuActivity}>
          <div className="flex flex-col gap-5">
            <div className="flex justify-between gap-3 text-sm">
              <span className="text-muted">ظرفیت تکمیل‌شده</span>

              <span className="font-bold">
                {approvedTeams.length.toLocaleString("fa-IR")}
                {" از "}
                {tournament.maxTeams.toLocaleString("fa-IR")}
              </span>
            </div>

            <div className="h-3 overflow-hidden rounded-full bg-surface-elevated">
              <div
                className="h-full rounded-full bg-primary transition-all"
                style={{
                  width: `${capacityPercent}%`,
                }}
              />
            </div>

            <div className="flex justify-between gap-3 text-xs text-muted">
              <span>ظرفیت باقی‌مانده</span>

              <span>
                {Math.max(
                  0,
                  tournament.maxTeams - approvedTeams.length,
                ).toLocaleString("fa-IR")}
                {" تیم"}
              </span>
            </div>
          </div>
        </ProfilePanel>

        <ProfilePanel title="اطلاعات مسابقات" icon={LuCalendarDays}>
          <div className="flex flex-col gap-5 text-sm">
            <div className="flex flex-wrap justify-between gap-3">
              <span className="text-muted">مهلت ثبت‌نام</span>

              <span>
                {formatTournamentDate(tournament.registrationDeadline)}
              </span>
            </div>

            <div className="flex flex-wrap justify-between gap-3">
              <span className="text-muted">شروع مسابقات</span>

              <span>{formatTournamentDate(tournament.startDate)}</span>
            </div>

            <div className="flex flex-wrap justify-between gap-3">
              <span className="text-muted">مجموع جوایز</span>

              <span className="font-bold text-warning">
                {formatTournamentPrice(tournament.prizePool)}
              </span>
            </div>
          </div>
        </ProfilePanel>
      </div>
    </div>
  );
}

export default TournamentDashboardOverview;
