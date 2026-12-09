"use client";

import { useState } from "react";

import Link from "next/link";

import {
  LuArrowLeft,
  LuArrowRight,
  LuCircleAlert,
  LuClipboardCheck,
  LuTrophy,
} from "react-icons/lu";

import Button from "../../ui/Button";

import RegistrationConfirmation from "./RegistrationConfirmation";
import RegistrationRoster from "./RegistrationRoster";
import RegistrationStepper from "./RegistrationStepper";
import RegistrationSuccess from "./RegistrationSuccess";
import RegistrationSummary from "./RegistrationSummary";
import RegistrationTeamSelector from "./RegistrationTeamSelector";

import {
  getTeamRegistrationError,
  getTournamentRegistrationError,
} from "../../../utils/tournament";

function TournamentRegistrationForm({
  tournament,
  teams = [],
  rules = [],
  registrations = [],
}) {
  const [currentStep, setCurrentStep] = useState(1);

  const [selectedTeamId, setSelectedTeamId] = useState(null);

  const [acceptedRules, setAcceptedRules] = useState(false);

  const [error, setError] = useState("");

  const [isSubmitted, setIsSubmitted] = useState(false);

  const selectedTeam = teams.find(
    (team) => String(team.id) === String(selectedTeamId),
  );

  const isRegistrationClosed =
    tournament.status !== "registration" ||
    tournament.registeredTeams >= tournament.maxTeams;

  function handleSelectTeam(teamId) {
    setSelectedTeamId(teamId);
    setAcceptedRules(false);
    setError("");
  }

  function validateRegistration() {
    const tournamentError = getTournamentRegistrationError(
      tournament,
      Date.now(),
    );

    if (tournamentError) {
      return tournamentError;
    }

    return getTeamRegistrationError({
      team: selectedTeam,
      roster: selectedTeam?.roster ?? [],
      registrations,
      tournamentId: tournament.id,
    });
  }

  function handleNext() {
    const validationError = validateRegistration();

    if (validationError) {
      setError(validationError);
      return;
    }

    setError("");

    setCurrentStep((previous) => Math.min(previous + 1, 3));
  }

  function handleBack() {
    setError("");

    setCurrentStep((previous) => Math.max(previous - 1, 1));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (currentStep !== 3 || isSubmitted) return;

    const validationError = validateRegistration();

    if (validationError) {
      setError(validationError);
      return;
    }

    if (rules.length === 0) {
      setError("قوانین مسابقات هنوز منتشر نشده‌اند.");
      return;
    }

    if (!acceptedRules) {
      setError("ابتدا قوانین مسابقات را تأیید کنید.");
      return;
    }

    if (tournament.entryFee > 0) {
      setError("ثبت‌نام مسابقات دارای هزینه ورود هنوز فعال نشده است.");

      return;
    }

    setError("");
    setIsSubmitted(true);
  }

  if (isSubmitted && selectedTeam) {
    return <RegistrationSuccess tournament={tournament} team={selectedTeam} />;
  }

  if (isRegistrationClosed) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center gap-5 rounded-2xl border border-border bg-surface p-8 text-center">
        <LuCircleAlert className="size-14 text-warning" />

        <h1 className="text-lg font-bold">
          ثبت‌نام در این تورنمنت امکان‌پذیر نیست
        </h1>

        <p className="text-sm leading-8 text-muted">
          ظرفیت مسابقات تکمیل شده یا ثبت‌نام در حال حاضر فعال نیست.
        </p>

        <Link
          href={`/tournaments/${tournament.id}`}
          className="text-sm font-bold text-primary"
        >
          بازگشت به جزئیات تورنمنت
        </Link>
      </div>
    );
  }

  return (
    <div className="flex min-w-0 flex-col gap-6">
      <Link
        href={`/tournaments/${tournament.id}`}
        className="flex w-fit items-center gap-2 text-sm text-muted hover:text-primary"
      >
        <LuArrowRight className="size-5" />
        بازگشت به تورنمنت
      </Link>

      <div className="flex items-center gap-4">
        <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <LuTrophy className="size-7" />
        </div>

        <div className="flex min-w-0 flex-col gap-2">
          <h1 className="text-xl font-black sm:text-2xl">ثبت‌نام در تورنمنت</h1>

          <p className="text-sm text-muted">{tournament.title}</p>
        </div>
      </div>

      <div className="grid min-w-0 items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <form
          noValidate
          onSubmit={handleSubmit}
          className="flex min-w-0 flex-col gap-5"
        >
          <RegistrationStepper currentStep={currentStep} />

          {currentStep === 1 && (
            <RegistrationTeamSelector
              teams={teams}
              tournamentId={tournament.id}
              registrations={registrations}
              selectedTeamId={selectedTeamId}
              onSelect={handleSelectTeam}
            />
          )}

          {currentStep === 2 && selectedTeam && (
            <RegistrationRoster team={selectedTeam} />
          )}

          {currentStep === 3 && selectedTeam && (
            <RegistrationConfirmation
              team={selectedTeam}
              tournament={tournament}
              rules={rules}
              acceptedRules={acceptedRules}
              onAcceptRules={(checked) => {
                setAcceptedRules(checked);
                setError("");
              }}
            />
          )}

          {error && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-xl border border-danger/20 bg-danger/5 p-4 text-sm text-danger"
            >
              <LuCircleAlert className="mt-1 size-5 shrink-0" />

              <span className="leading-7">{error}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-surface p-4">
            {currentStep > 1 ? (
              <Button type="button" variant="outline" onClick={handleBack}>
                <LuArrowRight className="size-4" />
                مرحله قبل
              </Button>
            ) : (
              <Link
                href={`/tournaments/${tournament.id}`}
                className="text-sm text-muted hover:text-primary"
              >
                انصراف
              </Link>
            )}

            {currentStep < 3 ? (
              <Button
                type="button"
                disabled={!selectedTeam}
                onClick={handleNext}
              >
                {currentStep === 1 ? "بررسی بازیکنان" : "ادامه ثبت‌نام"}

                <LuArrowLeft className="size-4" />
              </Button>
            ) : (
              <Button
                type="submit"
                disabled={
                  !acceptedRules ||
                  rules.length === 0 ||
                  tournament.entryFee > 0
                }
              >
                <LuClipboardCheck className="size-5" />
                تأیید و ثبت‌نام
              </Button>
            )}
          </div>
        </form>

        <RegistrationSummary
          tournament={tournament}
          selectedTeam={selectedTeam}
        />
      </div>
    </div>
  );
}

export default TournamentRegistrationForm;
