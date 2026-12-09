"use client";

import { useState } from "react";

import Link from "next/link";

import { LuInfo, LuShield, LuX } from "react-icons/lu";

import TeamConfirmModal from "./TeamConfirmModal";
import TeamDashboardHeader from "./TeamDashboardHeader";
import TeamDashboardTabs from "./TeamDashboardTabs";
import TeamJoinRequests from "./TeamJoinRequests";
import TeamManageMembers from "./TeamManageMembers";
import TeamManageSettings from "./TeamManageSettings";

import { TEAM_POSITIONS } from "../../../../constants/TeamPositions";

function TeamDashboard({ initialTeam, initialMembers, initialRequests }) {
  const [team, setTeam] = useState(initialTeam);

  const [members, setMembers] = useState(() =>
    initialMembers.map((member) => ({
      ...member,

      // محافظت آزمایشی از کاپیتان اولیه
      // تا زمان اتصال مالکیت واقعی به API
      isProtected: member.isCaptain,
    })),
  );

  const [requests, setRequests] = useState(initialRequests);

  const [activeTab, setActiveTab] = useState("members");

  const [confirmation, setConfirmation] = useState(null);

  const [message, setMessage] = useState("");

  const [finished, setFinished] = useState(null);

  const isOwner = team.membershipRole === "owner";

  const canManage = isOwner || team.membershipRole === "captain";

  function closeConfirmation() {
    setConfirmation(null);
  }

  // Change Position

  function handleChangeRole(memberId, newRole) {
    if (!canManage) return;

    const isValidRole = TEAM_POSITIONS.some(
      (position) => position.role === newRole,
    );

    if (!isValidRole) return;

    const currentMember = members.find((member) => member.id === memberId);

    if (!currentMember || currentMember.teamRole === newRole) {
      return;
    }

    setMembers((prev) => {
      const target = prev.find((member) => member.id === memberId);

      if (!target) return prev;

      return prev.map((member) => {
        if (member.id === memberId) {
          return {
            ...member,
            teamRole: newRole,
          };
        }

        if (member.teamRole === newRole) {
          return {
            ...member,
            teamRole: target.teamRole,
          };
        }

        return member;
      });
    });

    setMessage("نقش بازیکنان به‌روزرسانی شد.");
  }

  // Set Captain

  function handleSetCaptain(member) {
    if (!isOwner || member.isCaptain) return;

    setConfirmation({
      title: "تغییر کاپیتان تیم",
      description: `آیا می‌خواهید ${member.username} را به‌عنوان کاپیتان جدید تیم انتخاب کنید؟`,
      confirmLabel: "تعیین کاپیتان",
      variant: "primary",

      action: () => {
        setMembers((prev) =>
          prev.map((item) => ({
            ...item,
            isCaptain: item.id === member.id,
          })),
        );

        setMessage("کاپیتان تیم تغییر کرد.");
      },
    });
  }

  // Remove Member

  function handleRemoveMember(member) {
    if (!canManage || member.isProtected || member.isCaptain) {
      return;
    }

    setConfirmation({
      title: "حذف بازیکن از تیم",
      description: `آیا از حذف ${member.username} از ترکیب تیم مطمئن هستید؟`,
      confirmLabel: "حذف بازیکن",

      action: () => {
        setMembers((prev) => prev.filter((item) => item.id !== member.id));

        setMessage("بازیکن از ترکیب تیم حذف شد.");
      },
    });
  }

  // Accept Request

  function handleAcceptRequest(request) {
    if (!canManage) return;

    const isOccupied = members.some(
      (member) => member.teamRole === request.role,
    );

    const isAlreadyMember = members.some(
      (member) => member.id === request.player.id,
    );

    const isValidRole = TEAM_POSITIONS.some(
      (position) => position.role === request.role,
    );

    if (
      isOccupied ||
      isAlreadyMember ||
      !isValidRole ||
      members.length >= team.maxMembers
    ) {
      setMessage("امکان پذیرش این درخواست وجود ندارد.");

      return;
    }

    setConfirmation({
      title: "پذیرش درخواست عضویت",
      description: `با پذیرش درخواست، ${request.player.username} به ترکیب اصلی تیم اضافه خواهد شد.`,
      confirmLabel: "پذیرش درخواست",
      variant: "primary",

      action: () => {
        setMembers((prev) => [
          ...prev,
          {
            ...request.player,
            teamRole: request.role,
            isCaptain: false,
            isProtected: false,
          },
        ]);

        setRequests((prev) => prev.filter((item) => item.id !== request.id));

        setMessage("درخواست پذیرفته شد و بازیکن به تیم اضافه شد.");
      },
    });
  }

  // Reject Request

  function handleRejectRequest(request) {
    if (!canManage) return;

    setConfirmation({
      title: "رد درخواست عضویت",
      description: `آیا از رد درخواست ${request.player.username} مطمئن هستید؟`,
      confirmLabel: "رد درخواست",

      action: () => {
        setRequests((prev) => prev.filter((item) => item.id !== request.id));

        setMessage("درخواست عضویت رد شد.");
      },
    });
  }

  // Recruitment Status

  function handleToggleRecruitment(value) {
    if (!isOwner) return;

    setTeam((prev) => ({
      ...prev,
      isRecruiting: value,
    }));

    setMessage(value ? "جذب بازیکن فعال شد." : "جذب بازیکن غیرفعال شد.");
  }

  // Delete Team

  function handleDeleteTeam() {
    if (!isOwner) return;

    setConfirmation({
      title: "حذف تیم",
      description: `آیا از حذف تیم ${team.name} مطمئن هستید؟ این عملیات فعلاً آزمایشی است.`,
      confirmLabel: "حذف تیم",

      action: () => {
        setFinished("deleted");
      },
    });
  }

  // Leave Team

  function handleLeaveTeam() {
    if (isOwner) return;

    setConfirmation({
      title: "خروج از تیم",
      description: `آیا از خروج از تیم ${team.name} مطمئن هستید؟`,
      confirmLabel: "خروج از تیم",

      action: () => {
        setFinished("left");
      },
    });
  }

  function handleConfirm() {
    if (!confirmation) return;

    confirmation.action();

    closeConfirmation();
  }

  // Finished State

  if (finished) {
    return (
      <section className="flex min-h-96 flex-col items-center justify-center gap-5 rounded-2xl border border-border bg-surface p-6 text-center">
        <div className="flex size-20 items-center justify-center rounded-2xl bg-success/10 text-success">
          <LuShield className="size-10" />
        </div>

        <h1 className="text-xl font-bold">
          {finished === "deleted"
            ? "حذف آزمایشی تیم انجام شد"
            : "خروج آزمایشی از تیم انجام شد"}
        </h1>

        <p className="max-w-md text-sm leading-8 text-muted">
          این عملیات در دیتابیس ذخیره نشده است و اطلاعات آزمایشی پس از بازگشت به
          لیست همچنان نمایش داده خواهند شد.
        </p>

        <Link
          href="/profile/teams"
          className="flex h-12 items-center justify-center rounded-xl bg-primary px-6 text-sm font-bold text-primary-foreground hover:bg-primary-hover"
        >
          بازگشت به تیم‌های من
        </Link>
      </section>
    );
  }

  return (
    <div className="flex min-w-0 flex-col gap-6 lg:gap-8">
      <TeamDashboardHeader team={team} membersCount={members.length} />

      <div className="flex items-start gap-3 rounded-xl border border-info/20 bg-info/5 p-4">
        <LuInfo className="mt-1 size-5 shrink-0 text-info" />

        <p className="text-xs leading-7 text-muted">
          تغییرات این داشبورد آزمایشی هستند و پس از بارگذاری مجدد صفحه ذخیره
          نخواهند ماند.
        </p>
      </div>

      <TeamDashboardTabs
        activeTab={activeTab}
        onChange={setActiveTab}
        canManage={canManage}
        requestsCount={requests.length}
      />

      {message && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface p-4"
        >
          <div className="flex items-center gap-3 text-sm">
            <LuInfo className="size-5 shrink-0 text-info" />
            {message}
          </div>

          <button
            type="button"
            aria-label="بستن پیام"
            onClick={() => setMessage("")}
            className="text-muted hover:text-foreground"
          >
            <LuX className="size-5" />
          </button>
        </div>
      )}

      {activeTab === "members" && (
        <TeamManageMembers
          members={members}
          isOwner={isOwner}
          canManage={canManage}
          onChangeRole={handleChangeRole}
          onSetCaptain={handleSetCaptain}
          onRemove={handleRemoveMember}
        />
      )}

      {activeTab === "requests" && canManage && (
        <TeamJoinRequests
          requests={requests}
          members={members}
          maxMembers={team.maxMembers}
          onAccept={handleAcceptRequest}
          onReject={handleRejectRequest}
        />
      )}

      {activeTab === "settings" && (
        <TeamManageSettings
          team={team}
          isOwner={isOwner}
          onToggleRecruitment={handleToggleRecruitment}
          onDelete={handleDeleteTeam}
          onLeave={handleLeaveTeam}
        />
      )}

      {confirmation && (
        <TeamConfirmModal
          title={confirmation.title}
          description={confirmation.description}
          confirmLabel={confirmation.confirmLabel}
          variant={confirmation.variant}
          onConfirm={handleConfirm}
          onClose={closeConfirmation}
        />
      )}
    </div>
  );
}

export default TeamDashboard;
