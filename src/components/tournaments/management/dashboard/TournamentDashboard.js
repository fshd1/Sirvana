"use client";

import { useState } from "react";

import { LuCircleAlert, LuCircleCheck, LuInfo, LuX } from "react-icons/lu";

import TournamentDashboardHeader from "./TournamentDashboardHeader";
import TournamentDashboardOverview from "./TournamentDashboardOverview";
import TournamentDashboardTabs from "./TournamentDashboardTabs";
import TournamentManageBracket from "./TournamentManageBracket";
import TournamentManageMatches from "./TournamentManageMatches";
import TournamentManageRegistrations from "./TournamentManageRegistrations";
import TournamentManageSettings from "./TournamentManageSettings";
import TournamentManageTeams from "./TournamentManageTeams";

import TeamConfirmModal from "../../../teams/management/dashboard/TeamConfirmModal";

import {
  generateSingleElimination,
  isPowerOfTwo,
  recordMatchResult,
} from "../../../../utils/tournamentBracket";

function TournamentDashboard({ initialTournament, initialRegistrations = [] }) {
  const [tournament, setTournament] = useState(initialTournament);

  const [registrations, setRegistrations] = useState(initialRegistrations);

  const [matches, setMatches] = useState([]);

  const [activeTab, setActiveTab] = useState("overview");

  const [confirmation, setConfirmation] = useState(null);

  const [message, setMessage] = useState(null);

  const approvedTeams = registrations
    .filter((registration) => registration.status === "approved")
    .map((registration) => registration.team);

  const pendingCount = registrations.filter(
    (registration) => registration.status === "pending",
  ).length;

  const isFull = approvedTeams.length >= tournament.maxTeams;

  const canManageRegistrations =
    tournament.status === "registration" && matches.length === 0;

  function showSuccess(text) {
    setMessage({
      type: "success",
      text,
    });
  }

  function showError(text) {
    setMessage({
      type: "error",
      text,
    });
  }

  function handleApprove(registrationId) {
    const registration = registrations.find(
      (item) => item.id === registrationId,
    );

    if (
      !canManageRegistrations ||
      isFull ||
      !registration ||
      registration.status !== "pending" ||
      registration.team.membersCount !== 5
    ) {
      showError("امکان تأیید این درخواست وجود ندارد.");

      return;
    }

    const isDuplicate = approvedTeams.some(
      (team) => team.id === registration.team.id,
    );

    if (isDuplicate) {
      showError("این تیم قبلاً تأیید شده است.");
      return;
    }

    setRegistrations((previous) =>
      previous.map((item) =>
        item.id === registrationId
          ? {
              ...item,
              status: "approved",
            }
          : item,
      ),
    );

    showSuccess("ثبت‌نام تیم تأیید شد.");
  }

  function handleReject(registrationId) {
    const registration = registrations.find(
      (item) => item.id === registrationId,
    );

    if (!canManageRegistrations || registration?.status !== "pending") {
      return;
    }

    setConfirmation({
      title: "رد درخواست ثبت‌نام",

      description: "آیا از رد درخواست این تیم اطمینان دارید؟",

      confirmLabel: "رد درخواست",

      variant: "danger",

      action: () => {
        setRegistrations((previous) =>
          previous.map((item) =>
            item.id === registrationId
              ? {
                  ...item,
                  status: "rejected",
                }
              : item,
          ),
        );

        showSuccess("درخواست ثبت‌نام رد شد.");
      },
    });
  }

  function handleRemoveTeam(teamId) {
    if (!canManageRegistrations) return;

    setConfirmation({
      title: "حذف تیم از مسابقات",

      description: "ثبت‌نام تیم لغو خواهد شد و ظرفیت آن آزاد می‌شود.",

      confirmLabel: "حذف تیم",

      variant: "danger",

      action: () => {
        setRegistrations((previous) =>
          previous.map((item) =>
            item.team.id === teamId && item.status === "approved"
              ? {
                  ...item,
                  status: "cancelled",
                }
              : item,
          ),
        );

        showSuccess("تیم از مسابقات حذف شد.");
      },
    });
  }

  function handleCloseRegistration() {
    if (
      tournament.status !== "registration" ||
      pendingCount > 0 ||
      approvedTeams.length < 4 ||
      (tournament.format === "single_elimination" &&
        !isPowerOfTwo(approvedTeams.length))
    ) {
      showError("شرایط پایان ثبت‌نام فراهم نیست.");

      return;
    }

    setConfirmation({
      title: "پایان ثبت‌نام",

      description:
        "بعد از بستن ثبت‌نام، امکان تغییر تیم‌های شرکت‌کننده وجود نخواهد داشت.",

      confirmLabel: "بستن ثبت‌نام",

      variant: "primary",

      action: () => {
        setTournament((previous) => ({
          ...previous,
          status: "upcoming",
        }));

        showSuccess("ثبت‌نام مسابقات بسته شد.");
      },
    });
  }

  function handleGenerateBracket() {
    if (
      tournament.status !== "upcoming" ||
      tournament.format !== "single_elimination" ||
      matches.length > 0 ||
      approvedTeams.length < 4 ||
      !isPowerOfTwo(approvedTeams.length)
    ) {
      showError("شرایط قرعه‌کشی فراهم نیست.");
      return;
    }

    setConfirmation({
      title: "قرعه‌کشی مسابقات",

      description: "تیم‌ها به‌صورت تصادفی در جدول مسابقات قرار خواهند گرفت.",

      confirmLabel: "انجام قرعه‌کشی",

      variant: "primary",

      action: () => {
        try {
          const generatedMatches = generateSingleElimination(approvedTeams);

          setMatches(generatedMatches);

          showSuccess("جدول مسابقات با موفقیت ایجاد شد.");
        } catch (error) {
          showError(error.message);
        }
      },
    });
  }

  function handleSchedule(matchId, scheduledAt) {
    const match = matches.find((item) => item.id === matchId);

    if (
      !match ||
      match.status === "completed" ||
      !["upcoming", "ongoing"].includes(tournament.status)
    ) {
      return;
    }

    const date = new Date(`${scheduledAt}+03:30`).getTime();

    const tournamentStart = new Date(tournament.startDate).getTime();

    if (!Number.isFinite(date) || date < Date.now() || date < tournamentStart) {
      showError("زمان مسابقه باید در آینده و بعد از شروع تورنمنت باشد.");

      return;
    }

    setMatches((previous) =>
      previous.map((item) =>
        item.id === matchId
          ? {
              ...item,
              scheduledAt,
            }
          : item,
      ),
    );

    showSuccess("زمان مسابقه ذخیره شد.");
  }

  function handleResult(matchId, scoreA, scoreB) {
    if (tournament.status !== "ongoing") return;

    try {
      // Validate before opening confirmation.
      recordMatchResult(matches, matchId, scoreA, scoreB);

      setConfirmation({
        title: "ثبت نتیجه نهایی",

        description:
          "بعد از ثبت نتیجه، تیم برنده به مرحله بعد صعود خواهد کرد. نتیجه در این نسخه قابل ویرایش نیست.",

        confirmLabel: "تأیید نتیجه",

        variant: "primary",

        action: () => {
          try {
            const updatedMatches = recordMatchResult(
              matches,
              matchId,
              scoreA,
              scoreB,
            );

            setMatches(updatedMatches);

            showSuccess("نتیجه مسابقه ثبت شد.");
          } catch (error) {
            showError(error.message);
          }
        },
      });
    } catch (error) {
      showError(error.message);
    }
  }

  function handleStart() {
    if (tournament.status !== "upcoming" || matches.length === 0) {
      showError("ابتدا جدول مسابقات را ایجاد کنید.");
      return;
    }

    setConfirmation({
      title: "شروع تورنمنت",

      description: "مسابقات وارد وضعیت در حال برگزاری خواهند شد.",

      confirmLabel: "شروع مسابقات",

      variant: "primary",

      action: () => {
        setTournament((previous) => ({
          ...previous,
          status: "ongoing",
        }));

        showSuccess("تورنمنت آغاز شد.");
      },
    });
  }

  function handleComplete() {
    if (
      tournament.status !== "ongoing" ||
      matches.length === 0 ||
      !matches.every((match) => match.status === "completed")
    ) {
      showError("ابتدا نتیجه تمام مسابقات را ثبت کنید.");

      return;
    }

    setConfirmation({
      title: "پایان تورنمنت",

      description:
        "تمام مسابقات پایان یافته‌اند. آیا از پایان تورنمنت اطمینان دارید؟",

      confirmLabel: "پایان تورنمنت",

      variant: "primary",

      action: () => {
        setTournament((previous) => ({
          ...previous,
          status: "completed",
        }));

        showSuccess("تورنمنت با موفقیت پایان یافت.");
      },
    });
  }

  function handleConfirm() {
    const action = confirmation?.action;

    setConfirmation(null);

    action?.();
  }

  return (
    <div className="flex min-w-0 flex-col gap-6 lg:gap-8">
      <TournamentDashboardHeader tournament={tournament} />

      <TournamentDashboardTabs
        activeTab={activeTab}
        onChange={setActiveTab}
        pendingCount={pendingCount}
      />

      {message && (
        <div
          role="status"
          className={`flex items-center gap-3 rounded-xl border p-4 text-sm ${
            message.type === "success"
              ? "border-success/20 bg-success/5 text-success"
              : "border-danger/20 bg-danger/5 text-danger"
          }`}
        >
          {message.type === "success" ? (
            <LuCircleCheck className="size-5 shrink-0" />
          ) : (
            <LuCircleAlert className="size-5 shrink-0" />
          )}

          <span className="flex-1 leading-7">{message.text}</span>

          <button
            type="button"
            aria-label="بستن پیام"
            onClick={() => setMessage(null)}
          >
            <LuX className="size-5" />
          </button>
        </div>
      )}

      {activeTab === "overview" && (
        <TournamentDashboardOverview
          tournament={tournament}
          approvedTeams={approvedTeams}
          pendingCount={pendingCount}
          matches={matches}
        />
      )}

      {activeTab === "registrations" && (
        <TournamentManageRegistrations
          registrations={registrations}
          canManage={canManageRegistrations}
          isFull={isFull}
          onApprove={handleApprove}
          onReject={handleReject}
        />
      )}

      {activeTab === "teams" && (
        <TournamentManageTeams
          teams={approvedTeams}
          canManage={canManageRegistrations}
          onRemove={handleRemoveTeam}
        />
      )}

      {activeTab === "bracket" && (
        <TournamentManageBracket
          tournament={tournament}
          teams={approvedTeams}
          matches={matches}
          onGenerate={handleGenerateBracket}
        />
      )}

      {activeTab === "matches" && (
        <TournamentManageMatches
          matches={matches}
          teams={approvedTeams}
          tournamentStatus={tournament.status}
          onSchedule={handleSchedule}
          onResult={handleResult}
        />
      )}

      {activeTab === "settings" && (
        <TournamentManageSettings
          tournament={tournament}
          teams={approvedTeams}
          matches={matches}
          pendingCount={pendingCount}
          onCloseRegistration={handleCloseRegistration}
          onStart={handleStart}
          onComplete={handleComplete}
        />
      )}

      <div className="flex items-start gap-3 rounded-xl border border-info/20 bg-info/5 p-4">
        <LuInfo className="mt-1 size-5 shrink-0 text-info" />

        <p className="text-xs leading-7 text-muted">
          این داشبورد در حالت آزمایشی قرار دارد. تمام تغییرات در State محلی
          ذخیره می‌شوند و با بارگذاری مجدد صفحه از بین خواهند رفت.
        </p>
      </div>

      {confirmation && (
        <TeamConfirmModal
          title={confirmation.title}
          description={confirmation.description}
          confirmLabel={confirmation.confirmLabel}
          variant={confirmation.variant}
          onClose={() => setConfirmation(null)}
          onConfirm={handleConfirm}
        />
      )}
    </div>
  );
}

export default TournamentDashboard;
