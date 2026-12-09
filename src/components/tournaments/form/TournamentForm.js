"use client";

import { useState } from "react";

import Link from "next/link";

import {
  LuArrowRight,
  LuCircleAlert,
  LuCircleCheck,
  LuInfo,
  LuSave,
  LuSend,
  LuTrophy,
} from "react-icons/lu";

import Button from "../../ui/Button";

import TournamentBasicInformation from "./TournamentBasicInformation";
import TournamentDates from "./TournamentDates";
import TournamentFormImage from "./TournamentFormImage";
import TournamentFormPreview from "./TournamentFormPreview";
import TournamentPrizeSettings from "./TournamentPrizeSettings";
import TournamentRulesEditor from "./TournamentRulesEditor";
import TournamentSettings from "./TournamentSettings";

import { DEFAULT_TOURNAMENT_FORM } from "../../../constants/tournamentForm";

import { validateTournamentForm } from "../../../utils/validateTournamentForm";

function TournamentForm({
  organizer,
  initialValues = {},
  mode = "create",
  backHref = "/tournaments",
}) {
  const [values, setValues] = useState(() => ({
    ...DEFAULT_TOURNAMENT_FORM,
    ...initialValues,
  }));

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const isEdit = mode === "edit";

  function updateField(field, value) {
    setValues((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => {
      const nextErrors = { ...previous };

      delete nextErrors[field];

      if (field === "prizePool" || field === "maxTeams") {
        delete nextErrors.prizes;
      }

      if (field === "registrationDeadline") {
        delete nextErrors.startDate;
      }

      return nextErrors;
    });

    setMessage("");
  }

  function handleSaveDraft() {
    if (values.title.trim().length < 5) {
      setErrors({
        title: "برای ذخیره پیش‌نویس نام تورنمنت را وارد کنید.",
      });

      setMessage("");
      return;
    }

    setErrors({});

    setMessage(
      "فرایند ذخیره پیش‌نویس آزمایشی موفق بود. اطلاعات هنوز در دیتابیس ذخیره نشده‌اند.",
    );
  }

  function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateTournamentForm(values, {
      mode,
      now: Date.now(),
    });

    setErrors(validationErrors);
    setMessage("");

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const payload = {
      title: values.title.trim(),
      description: values.description.trim(),
      fullDescription: values.fullDescription.trim(),
      image: values.image,
      format: values.format,
      maxTeams: Number(values.maxTeams),
      isOnline: values.isOnline,
      startDate: new Date(`${values.startDate}+03:30`).toISOString(),
      registrationDeadline: new Date(
        `${values.registrationDeadline}+03:30`,
      ).toISOString(),
      prizePool: Number(values.prizePool),
      entryFee: isEdit ? values.entryFee : 0,
      prizes: values.prizes.map((prize) => ({
        position: prize.position,
        amount: Number(prize.amount),
      })),
      rules: values.rules.map((rule) => rule.trim()),
    };

    console.log("Tournament payload:", payload);

    setMessage(
      isEdit
        ? "ویرایش آزمایشی تورنمنت موفق بود. تغییرات هنوز در دیتابیس ذخیره نشده‌اند."
        : "فرایند ساخت تورنمنت آزمایشی موفق بود. اطلاعات هنوز در دیتابیس ذخیره نشده‌اند.",
    );
  }

  return (
    <div className="flex min-w-0 flex-col gap-6 lg:gap-8">
      <Link
        href={backHref}
        className="flex w-fit items-center gap-2 text-sm text-muted hover:text-primary"
      >
        <LuArrowRight className="size-5" />
        بازگشت
      </Link>

      <div className="flex items-center gap-4">
        <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <LuTrophy className="size-8" />
        </div>

        <div className="flex min-w-0 flex-col gap-3">
          <h1 className="text-xl font-black sm:text-2xl">
            {isEdit ? "ویرایش تورنمنت" : "برگزاری تورنمنت جدید"}
          </h1>

          <p className="text-xs leading-7 text-muted sm:text-sm">
            مسابقات خود را در جامعه سیروانا برگزار کنید.
          </p>
        </div>
      </div>

      <form
        noValidate
        onSubmit={handleSubmit}
        className="grid min-w-0 items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]"
      >
        <div className="flex min-w-0 flex-col gap-5">
          <TournamentFormImage
            initialImage={initialValues.image}
            onChange={(image) => updateField("image", image)}
          />

          {errors.image && (
            <p role="alert" className="text-xs text-danger">
              {errors.image}
            </p>
          )}

          <TournamentBasicInformation
            values={values}
            errors={errors}
            onChange={updateField}
          />

          <TournamentSettings
            values={values}
            errors={errors}
            onChange={updateField}
            isEdit={isEdit}
          />

          <TournamentDates
            values={values}
            errors={errors}
            onChange={updateField}
          />

          <TournamentPrizeSettings
            values={values}
            errors={errors}
            onChange={updateField}
          />

          <TournamentRulesEditor
            rules={values.rules}
            error={errors.rules}
            onChange={(rules) => updateField("rules", rules)}
          />

          {Object.keys(errors).length > 0 && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-xl border border-danger/20 bg-danger/5 p-4 text-sm text-danger"
            >
              <LuCircleAlert className="mt-1 size-5 shrink-0" />

              <div className="flex flex-col gap-2">
                <span className="font-bold">اطلاعات فرم را بررسی کنید.</span>

                {Object.values(errors).map((error, index) => (
                  <p key={index} className="text-xs leading-7">
                    {error}
                  </p>
                ))}
              </div>
            </div>
          )}

          {message && (
            <div
              role="status"
              className="flex items-start gap-3 rounded-xl border border-success/20 bg-success/5 p-4 text-sm text-success"
            >
              <LuCircleCheck className="mt-1 size-5 shrink-0" />

              <span className="leading-7">{message}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-surface p-4">
            <Link
              href={backHref}
              className="text-sm text-muted hover:text-primary"
            >
              انصراف
            </Link>

            <div className="flex flex-wrap gap-3">
              {!isEdit && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleSaveDraft}
                >
                  <LuSave className="size-4" />
                  ذخیره پیش‌نویس
                </Button>
              )}

              <Button type="submit">
                {isEdit ? (
                  <LuSave className="size-5" />
                ) : (
                  <LuSend className="size-5" />
                )}

                {isEdit ? "ذخیره تغییرات" : "انتشار تورنمنت"}
              </Button>
            </div>
          </div>
        </div>

        <aside className="flex min-w-0 flex-col gap-5 lg:sticky lg:top-24">
          <TournamentFormPreview values={values} organizer={organizer} />

          <div className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-5">
            <span className="text-sm font-bold">برگزارکننده مسابقات</span>

            <span className="text-sm text-primary">
              {organizer?.username || "شما"}
            </span>

            <p className="text-xs leading-7 text-muted">
              مدیریت ثبت‌نام تیم‌ها، زمان‌بندی، جدول مسابقات و نتایج از طریق
              داشبورد برگزارکننده انجام خواهد شد.
            </p>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-info/20 bg-info/5 p-4">
            <LuInfo className="mt-1 size-5 shrink-0 text-info" />

            <p className="text-xs leading-7 text-muted">
              این فرم در حالت آزمایشی قرار دارد و اطلاعات آن هنوز در سرور ذخیره
              نمی‌شود.
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
}

export default TournamentForm;
