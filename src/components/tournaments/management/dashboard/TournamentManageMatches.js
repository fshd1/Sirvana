"use client";

import { useState } from "react";

import { LuGamepad2, LuCalendarDays, LuCheck } from "react-icons/lu";

import ProfilePanel from "../../../profile/ProfilePanel";
import Input from "../../../ui/Input";
import Button from "../../../ui/Button";

const matchStatusLabels = {
  waiting: "در انتظار تعیین تیم‌ها",
  ready: "آماده برگزاری",
  completed: "پایان‌یافته",
};

function MatchCard({ match, teams, tournamentStatus, onSchedule, onResult }) {
  const [scoreA, setScoreA] = useState("");
  const [scoreB, setScoreB] = useState("");

  const [scheduledAt, setScheduledAt] = useState(match.scheduledAt || "");

  const teamA = teams.find((team) => team.id === match.teamAId);

  const teamB = teams.find((team) => team.id === match.teamBId);

  const isCompleted = match.status === "completed";

  const canSchedule =
    !isCompleted && ["upcoming", "ongoing"].includes(tournamentStatus);

  const canRecordResult =
    tournamentStatus === "ongoing" && match.status === "ready";

  return (
    <article className="flex min-w-0 flex-col gap-5 rounded-2xl border border-border p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-sm font-bold">
          مرحله {match.round.toLocaleString("fa-IR")}
          {" - مسابقه "}
          {match.position.toLocaleString("fa-IR")}
        </span>

        <span className="rounded-lg bg-surface-elevated px-3 py-2 text-xs text-muted">
          {matchStatusLabels[match.status]}
        </span>
      </div>

      <div
        dir="ltr"
        className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 rounded-xl bg-surface-elevated/50 p-4 text-center"
      >
        <div className="flex min-w-0 flex-col gap-3">
          <span className="truncate text-xs font-bold sm:text-sm">
            {teamA?.name || "TBD"}
          </span>

          <span className="text-2xl font-black">{match.scoreA ?? "-"}</span>
        </div>

        <span className="text-xs font-black text-primary">VS</span>

        <div className="flex min-w-0 flex-col gap-3">
          <span className="truncate text-xs font-bold sm:text-sm">
            {teamB?.name || "TBD"}
          </span>

          <span className="text-2xl font-black">{match.scoreB ?? "-"}</span>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <Input
          id={`${match.id}-schedule`}
          label="زمان برگزاری"
          type="datetime-local"
          dir="ltr"
          disabled={!canSchedule}
          value={scheduledAt}
          onChange={(event) => setScheduledAt(event.target.value)}
        />

        {canSchedule && (
          <Button
            variant="outline"
            disabled={!scheduledAt}
            onClick={() => onSchedule(match.id, scheduledAt)}
          >
            <LuCalendarDays className="size-4" />
            ذخیره زمان مسابقه
          </Button>
        )}
      </div>

      {canRecordResult && (
        <div className="flex flex-col gap-4 border-t border-border pt-5">
          <h3 className="text-sm font-bold">ثبت نتیجه مسابقه</h3>

          <div className="grid grid-cols-2 gap-3">
            <Input
              id={`${match.id}-score-a`}
              label={teamA?.name || "Team A"}
              type="number"
              min={0}
              step={1}
              value={scoreA}
              onChange={(event) => setScoreA(event.target.value)}
            />

            <Input
              id={`${match.id}-score-b`}
              label={teamB?.name || "Team B"}
              type="number"
              min={0}
              step={1}
              value={scoreB}
              onChange={(event) => setScoreB(event.target.value)}
            />
          </div>

          <Button
            disabled={
              scoreA === "" ||
              scoreB === "" ||
              Number(scoreA) === Number(scoreB)
            }
            onClick={() => onResult(match.id, Number(scoreA), Number(scoreB))}
          >
            <LuCheck className="size-5" />
            ثبت نتیجه نهایی
          </Button>
        </div>
      )}
    </article>
  );
}

function TournamentManageMatches({
  matches,
  teams,
  tournamentStatus,
  onSchedule,
  onResult,
}) {
  return (
    <ProfilePanel title="مدیریت مسابقات" icon={LuGamepad2}>
      {matches.length === 0 ? (
        <div className="flex flex-col items-center gap-4 py-12 text-center">
          <LuGamepad2 className="size-14 text-muted" />

          <p className="text-sm text-muted">
            ابتدا جدول مسابقات را ایجاد کنید.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          {matches.map((match) => (
            <MatchCard
              key={match.id}
              match={match}
              teams={teams}
              tournamentStatus={tournamentStatus}
              onSchedule={onSchedule}
              onResult={onResult}
            />
          ))}
        </div>
      )}
    </ProfilePanel>
  );
}

export default TournamentManageMatches;
