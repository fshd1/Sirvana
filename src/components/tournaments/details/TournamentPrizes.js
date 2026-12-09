import { LuTrophy, LuMedal } from "react-icons/lu";

import ProfilePanel from "../../profile/ProfilePanel";

import { formatTournamentPrice } from "../../../components/utils/tournament";

const medalStyles = {
  1: "bg-amber-500/10 text-amber-500 border-amber-500/30",
  2: "bg-slate-400/10 text-slate-400 border-slate-400/30",
  3: "bg-orange-700/10 text-orange-600 border-orange-700/30",
};

function TournamentPrizes({ prizePool, prizes = [] }) {
  return (
    <ProfilePanel title="جوایز مسابقات" icon={LuTrophy}>
      <div className="mb-6 flex flex-col items-center gap-4 rounded-2xl border border-warning/20 bg-warning/5 p-6 text-center">
        <LuTrophy className="size-12 text-warning" />

        <span className="text-sm text-muted">مجموع جوایز تورنمنت</span>

        <span className="text-xl font-black text-warning sm:text-2xl">
          {formatTournamentPrice(prizePool)}
        </span>
      </div>

      {prizes.length > 0 ? (
        <div className="flex flex-col gap-3">
          {prizes.map((prize) => (
            <div
              key={prize.position}
              className="flex flex-wrap items-center gap-4 rounded-xl border border-border p-4"
            >
              <div
                className={`flex size-12 shrink-0 items-center justify-center rounded-xl border ${
                  medalStyles[prize.position] ||
                  "border-border bg-surface-elevated text-muted"
                }`}
              >
                <LuMedal className="size-7" />
              </div>

              <span className="text-sm font-bold">
                مقام {prize.position.toLocaleString("fa-IR")}
              </span>

              <span className="ms-auto text-sm font-black">
                {formatTournamentPrice(prize.amount)}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <p className="py-6 text-center text-sm text-muted">
          نحوه تقسیم جوایز هنوز اعلام نشده است.
        </p>
      )}
    </ProfilePanel>
  );
}

export default TournamentPrizes;
