"use client";

import { useState } from "react";

import Link from "next/link";

import {
  LuArrowRight,
  LuShieldPlus,
  LuShieldCheck,
  LuInfo,
  LuCircleCheck,
  LuTriangleAlert,
  LuSave,
} from "react-icons/lu";

import Button from "../../ui/Button";

import TeamFormImages from "./TeamFormImages";
import TeamBasicInformation from "./TeamBasicInformation";
import TeamGamingInformation from "./TeamGamingInformation";
import TeamRecruitmentSettings from "./TeamRecruitmentSettings";
import TeamFormPreview from "./TeamFormPreview";

import { DEFAULT_TEAM_FORM, TEAM_LIMITS } from "../../../constants/teamForm";

import { TEAM_POSITIONS } from "../../../constants/TeamPositions";

import { PLAYER_PLAY_TIMES } from "../../../constants/playerFilters";

function TeamForm({
  founder,
  initialValues = {},
  mode = "create",
  backHref = "/teams",
  membersCount = 1,
}) {
  const isEdit = mode === "edit";

  const [form, setForm] = useState(() => ({
    ...DEFAULT_TEAM_FORM,
    ...initialValues,
  }));

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  function updateField(name, value) {
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
    setMessage("");
  }

  function validateForm() {
    const name = form.name.trim();
    const tag = form.tag.trim();
    const description = form.description.trim();

    if (name.length < 3 || name.length > TEAM_LIMITS.name) {
      return "نام تیم باید بین ۳ تا ۴۰ کاراکتر باشد.";
    }

    if (!/^[A-Z0-9]{2,6}$/.test(tag)) {
      return "تگ تیم باید شامل ۲ تا ۶ حرف انگلیسی بزرگ یا عدد باشد.";
    }

    if (
      description.length < 20 ||
      description.length > TEAM_LIMITS.description
    ) {
      return "توضیحات کوتاه تیم باید بین ۲۰ تا ۲۰۰ کاراکتر باشد.";
    }

    if (form.bio.length > TEAM_LIMITS.bio) {
      return "معرفی تیم بیش از حد طولانی است.";
    }

    if (form.location.length > TEAM_LIMITS.location) {
      return "موقعیت جغرافیایی بیش از حد طولانی است.";
    }

    const isValidRole = TEAM_POSITIONS.some(
      (position) => position.role === form.founderRole,
    );

    if (!isEdit && !isValidRole) {
      return "نقش خود در ترکیب اصلی تیم را انتخاب کنید.";
    }

    const isValidPlayTime = PLAYER_PLAY_TIMES.some(
      (time) => time.value !== "all" && time.value === form.playTime,
    );

    if (!isValidPlayTime) {
      return "زمان تمرین تیم را انتخاب کنید.";
    }

    return "";
  }

  function handleSubmit(event) {
    event.preventDefault();

    setMessage("");

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    setError("");

    setMessage(
      isEdit
        ? "اطلاعات ویرایش‌شده بررسی شد. ذخیره واقعی در فاز دوم فعال خواهد شد."
        : "اطلاعات تیم با موفقیت بررسی شد. ساخت واقعی تیم در فاز دوم فعال خواهد شد.",
    );
  }

  const HeaderIcon = isEdit ? LuSave : LuShieldPlus;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex min-w-0 flex-col gap-6 lg:gap-8"
    >
      {/* Header */}

      <div className="flex flex-col gap-5">
        <Link
          href={backHref}
          className="flex w-fit items-center gap-2 text-sm text-muted transition-colors hover:text-primary"
        >
          <LuArrowRight className="size-5" />
          بازگشت
        </Link>

        <div className="flex items-center gap-4">
          <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <HeaderIcon className="size-7" />
          </div>

          <div className="flex min-w-0 flex-col gap-2">
            <h1 className="text-xl font-black lg:text-2xl">
              {isEdit ? "ویرایش اطلاعات تیم" : "ساخت تیم جدید"}
            </h1>

            <p className="text-xs leading-7 text-muted sm:text-sm">
              {isEdit
                ? "اطلاعات و تنظیمات تیم خود را مدیریت کنید."
                : "تیم خود را بسازید و مسیر رقابتی جدیدی را آغاز کنید."}
            </p>
          </div>
        </div>
      </div>

      {/* Images */}

      <TeamFormImages
        logo={initialValues.logo || null}
        cover={initialValues.cover || null}
        onChange={updateField}
      />

      {/* Main Layout */}

      <div className="grid min-w-0 items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="flex min-w-0 flex-col gap-6">
          <TeamBasicInformation form={form} onChange={updateField} />

          <TeamGamingInformation
            form={form}
            founder={founder}
            onChange={updateField}
            isEdit={isEdit}
          />

          <TeamRecruitmentSettings
            value={form.isRecruiting}
            onChange={(value) => updateField("isRecruiting", value)}
          />
        </div>

        {/* Sidebar */}

        <aside className="flex min-w-0 flex-col gap-5 lg:sticky lg:top-28">
          <TeamFormPreview form={form} membersCount={membersCount} />

          <div className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-5">
            <div className="flex items-center gap-3">
              <LuShieldCheck className="size-6 shrink-0 text-success" />

              <h2 className="text-sm font-bold">مدیریت و مالکیت تیم</h2>
            </div>

            <p className="text-xs leading-8 text-muted">
              سازنده تیم به‌عنوان مالک آن شناخته می‌شود و در نسخه نهایی امکان
              مدیریت اعضا، ثبت آگهی جذب بازیکن و ثبت‌نام تیم در تورنمنت‌ها را
              خواهد داشت.
            </p>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-info/20 bg-info/5 p-4">
            <LuInfo className="mt-1 size-5 shrink-0 text-info" />

            <p className="text-xs leading-7 text-muted">
              اطلاعات این فرم فعلاً به‌صورت آزمایشی بررسی می‌شوند و در دیتابیس
              ذخیره نخواهند شد.
            </p>
          </div>
        </aside>
      </div>

      {/* Feedback */}

      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-danger/20 bg-danger/5 p-4 text-sm leading-7 text-danger"
        >
          <LuTriangleAlert className="mt-1 size-5 shrink-0" />
          {error}
        </div>
      )}

      {message && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-success/20 bg-success/5 p-4 text-sm leading-7 text-success"
        >
          <LuCircleCheck className="mt-1 size-5 shrink-0" />
          {message}
        </div>
      )}

      {/* Form Actions */}

      <div className="flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:justify-end">
        <Link
          href={backHref}
          className="flex h-12 items-center justify-center rounded-xl border border-border px-8 text-sm font-medium text-muted transition-colors hover:bg-surface-elevated"
        >
          انصراف
        </Link>

        <Button type="submit" size="lg">
          <HeaderIcon className="size-5" />

          {isEdit ? "ذخیره تغییرات" : "ساخت تیم"}
        </Button>
      </div>
    </form>
  );
}

export default TeamForm;
