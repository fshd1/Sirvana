import { LuGitFork, LuShuffle, LuTrophy, LuInfo } from "react-icons/lu";

import ProfilePanel from "../../../profile/ProfilePanel";
import Button from "../../../ui/Button";

import {
  getRoundName,
  isPowerOfTwo,
} from "../../../../utils/tournamentBracket";

function TournamentManageBracket({ tournament, teams, matches, onGenerate }) {
  const totalRounds = matches.reduce(
    (max, match) => Math.max(max, match.round),
    0,
  );

  const rounds = Array.from({ length: totalRounds }, (_, index) => index + 1);

  const isSupported = tournament.format === "single_elimination";

  const canGenerate =
    isSupported &&
    tournament.status === "upcoming" &&
    teams.length >= 4 &&
    isPowerOfTwo(teams.length) &&
    matches.length === 0;

  function getTeamName(teamId) {
    return teams.find((team) => team.id === teamId)?.name || "هنوز مشخص نشده";
  }

  const finalMatch = matches.find((match) => match.round === totalRounds);

  return (
    <ProfilePanel title="جدول مسابقات" icon={LuGitFork}>
      <div className="flex flex-col gap-6">
        {matches.length === 0 ? (
          <div className="flex flex-col items-center gap-5 rounded-xl border border-dashed border-border px-4 py-12 text-center">
            <LuGitFork className="size-16 text-muted" />

            <h3 className="text-base font-bold">
              جدول مسابقات هنوز ایجاد نشده است
            </h3>

            <p className="max-w-md text-xs leading-8 text-muted">
              بعد از بسته شدن ثبت‌نام و تأیید تیم‌ها، قرعه‌کشی مسابقات را انجام
              دهید.
            </p>

            <Button disabled={!canGenerate} onClick={onGenerate}>
              <LuShuffle className="size-5" />
              قرعه‌کشی مسابقات
            </Button>

            {!isSupported && (
              <p className="text-xs text-warning">
                قرعه‌کشی خودکار این فرمت هنوز پیاده‌سازی نشده است.
              </p>
            )}

            {isSupported && (
              <p className="text-xs leading-7 text-muted">
                تعداد تیم‌های تأییدشده باید ۴، ۸، ۱۶، ۳۲ یا ۶۴ باشد.
              </p>
            )}
          </div>
        ) : (
          <div
            dir="ltr"
            className="flex min-w-0 items-start gap-6 overflow-x-auto pb-5"
          >
            {rounds.map((round) => (
              <div key={round} className="flex w-64 shrink-0 flex-col gap-5">
                <h3
                  dir="rtl"
                  className="rounded-xl bg-surface-elevated p-3 text-center text-sm font-bold"
                >
                  {getRoundName(round, totalRounds)}
                </h3>

                {matches
                  .filter((match) => match.round === round)
                  .map((match) => (
                    <div
                      key={match.id}
                      className="overflow-hidden rounded-xl border border-border bg-surface"
                    >
                      <div className="border-b border-border bg-surface-elevated/50 px-3 py-2 text-xs text-muted">
                        Match {match.position}
                      </div>

                      {[
                        {
                          id: match.teamAId,
                          score: match.scoreA,
                        },
                        {
                          id: match.teamBId,
                          score: match.scoreB,
                        },
                      ].map((team, index) => {
                        const isWinner = team.id && team.id === match.winnerId;

                        return (
                          <div
                            key={index}
                            className={`flex min-w-0 items-center justify-between gap-3 border-b border-border p-3 last:border-b-0 ${
                              isWinner ? "bg-success/10 text-success" : ""
                            }`}
                          >
                            <span className="truncate text-xs font-medium">
                              {getTeamName(team.id)}
                            </span>

                            <span className="font-bold">
                              {team.score ?? "-"}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  ))}
              </div>
            ))}
          </div>
        )}

        {finalMatch?.winnerId && (
          <div className="flex flex-col items-center gap-4 rounded-2xl border border-warning/20 bg-warning/5 p-8 text-center">
            <LuTrophy className="size-14 text-warning" />

            <span className="text-sm text-muted">قهرمان تورنمنت</span>

            <span className="text-2xl font-black text-warning">
              {getTeamName(finalMatch.winnerId)}
            </span>
          </div>
        )}

        <div className="flex items-start gap-3 rounded-xl bg-surface-elevated p-4">
          <LuInfo className="size-5 shrink-0 text-info" />

          <p className="text-xs leading-7 text-muted">
            نتایج مسابقات از تب مسابقات ثبت می‌شوند و جدول به‌صورت خودکار
            به‌روزرسانی خواهد شد.
          </p>
        </div>
      </div>
    </ProfilePanel>
  );
}

export default TournamentManageBracket;
