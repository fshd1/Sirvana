import Image from "next/image";

import {
  LuCalendarDays,
  LuCoins,
  LuShield,
  LuTrophy,
  LuUsers,
} from "react-icons/lu";

import {
  formatTournamentDate,
  formatTournamentPrice,
} from "../../../utils/tournament";

function RegistrationSummary({ tournament, selectedTeam }) {
  const remainingTeams = Math.max(
    0,
    tournament.maxTeams - tournament.registeredTeams,
  );

  const items = [
    {
      label: "مجموع جوایز",
      value: formatTournamentPrice(tournament.prizePool),
      icon: LuTrophy,
    },
    {
      label: "ظرفیت باقی‌مانده",
      value: `${remainingTeams.toLocaleString("fa-IR")} تیم`,
      icon: LuUsers,
    },
    {
      label: "مهلت ثبت‌نام",
      value: formatTournamentDate(tournament.registrationDeadline),
      icon: LuCalendarDays,
    },
    {
      label: "شروع مسابقات",
      value: formatTournamentDate(tournament.startDate),
      icon: LuCalendarDays,
    },
  ];

  return (
    <aside className="flex min-w-0 flex-col gap-5 lg:sticky lg:top-24">
      <section className="overflow-hidden rounded-2xl border border-border bg-surface">
        <div className="relative h-36 overflow-hidden bg-surface-elevated">
          <Image
            src={tournament.image}
            alt={tournament.title}
            fill
            sizes="(max-width: 1024px) 100vw, 400px"
            className="object-cover"
          />

          <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent" />

          <h2 className="absolute inset-x-4 bottom-4 text-sm font-bold text-white">
            {tournament.title}
          </h2>
        </div>

        <div className="flex flex-col gap-5 p-5">
          <h3 className="text-sm font-bold">خلاصه ثبت‌نام</h3>

          {items.map(({ label, value, icon: Icon }) => (
            <div
              key={label}
              className="flex flex-wrap items-center justify-between gap-2 text-xs"
            >
              <span className="flex items-center gap-2 text-muted">
                <Icon className="size-4 shrink-0" />
                {label}
              </span>

              <span className="font-medium">{value}</span>
            </div>
          ))}

          {selectedTeam && (
            <div className="flex items-center gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4">
              <LuShield className="size-6 shrink-0 text-primary" />

              <div className="flex min-w-0 flex-col gap-2">
                <span className="text-xs text-muted">تیم انتخاب‌شده</span>

                <span className="truncate text-sm font-bold">
                  {selectedTeam.name}
                </span>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between gap-3 border-t border-border pt-5">
            <span className="flex items-center gap-2 text-sm text-muted">
              <LuCoins className="size-5" />
              هزینه ورود
            </span>

            <span className="font-black text-success">
              {formatTournamentPrice(tournament.entryFee)}
            </span>
          </div>
        </div>
      </section>
    </aside>
  );
}

export default RegistrationSummary;
