"use client";

import Link from "next/link";
import { useState } from "react";

import {
  LuArrowRight,
  LuCircleAlert,
  LuInfo,
  LuSave,
  LuSend,
} from "react-icons/lu";

import Button from "../../ui/Button";

import PostBasicInformation from "./PostBasicInformation";
import PostGamingInformation from "./PostGamingInformation";
import PostPreview from "./PostPreview";
import PostRequirements from "./PostRequirements";
import PostTypeSelector from "./PostTypeSelector";

import { DEFAULT_POST_FORM } from "../../../constants/postForm";

function PostForm({
  author,
  initialValues = DEFAULT_POST_FORM,
  mode = "create",
  backHref = "/posts",
}) {
  const [form, setForm] = useState(() => ({
    ...DEFAULT_POST_FORM,
    ...initialValues,
  }));

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const isEdit = mode === "edit";

  function updateField(name, value) {
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
    setMessage("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setMessage("");

    if (form.title.trim().length < 5) {
      setError("عنوان آگهی باید حداقل ۵ کاراکتر باشد.");
      return;
    }

    if (form.description.trim().length < 20) {
      setError("توضیحات آگهی باید حداقل ۲۰ کاراکتر باشد.");
      return;
    }

    if (!form.rank || !form.role || !form.playTime || form.mmr === "") {
      setError("لطفاً تمام اطلاعات گیمینگ را تکمیل کنید.");
      return;
    }

    const mmr = Number(form.mmr);

    if (!Number.isInteger(mmr) || mmr < 0 || mmr > 2147483647) {
      setError("مقدار MMR معتبر نیست.");
      return;
    }

    setMessage(
      isEdit
        ? "تغییرات فرم بررسی شد. ذخیره دائمی در فاز دوم فعال خواهد شد."
        : "اطلاعات آگهی بررسی شد. انتشار واقعی در فاز دوم فعال خواهد شد.",
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex min-w-0 flex-col gap-6">
      {/* Header */}

      <div
        className="flex flex-col gap-4
      sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex flex-col gap-2">
          <h1 className="text-xl font-black lg:text-2xl">
            {isEdit ? "ویرایش آگهی" : "ثبت آگهی جدید"}
          </h1>

          <p className="text-sm leading-7 text-muted">
            {isEdit
              ? "اطلاعات آگهی خود را به‌روزرسانی کنید."
              : "فرصت همکاری جدید خود را در سیروانا منتشر کنید."}
          </p>
        </div>

        <Link
          href={backHref}
          className="flex w-fit items-center gap-2
          text-sm text-muted hover:text-primary"
        >
          <LuArrowRight className="size-5" />
          بازگشت به آگهی‌ها
        </Link>
      </div>

      {/* Form Layout */}

      <div
        className="grid min-w-0 items-start gap-6
      lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]"
      >
        <div className="flex min-w-0 flex-col gap-5">
          <PostTypeSelector
            value={form.type}
            disabled={isEdit}
            onChange={(value) => updateField("type", value)}
          />

          <PostBasicInformation form={form} updateField={updateField} />

          <PostGamingInformation form={form} updateField={updateField} />

          <PostRequirements form={form} updateField={updateField} />
        </div>

        <aside
          className="flex min-w-0 flex-col
        gap-5 lg:sticky lg:top-28"
        >
          <PostPreview form={form} author={author} />

          <div
            className="flex items-start gap-3
          rounded-2xl border border-info/20
          bg-info/5 p-4"
          >
            <LuInfo
              className="mt-1 size-5
            shrink-0 text-info"
            />

            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-bold text-info">
                قبل از انتشار آگهی
              </h3>

              <p className="text-xs leading-7 text-muted">
                از صحت اطلاعات واردشده مطمئن شوید و از قرار دادن اطلاعات شخصی و
                راه‌های ارتباطی در توضیحات عمومی خودداری کنید.
              </p>
            </div>
          </div>
        </aside>
      </div>

      {/* Feedback */}

      {error && (
        <div
          role="alert"
          className="flex items-start gap-3
          rounded-xl border border-danger/20
          bg-danger/5 p-4 text-sm text-danger"
        >
          <LuCircleAlert className="size-5 shrink-0" />
          {error}
        </div>
      )}

      {message && (
        <div
          role="status"
          className="flex items-start gap-3
          rounded-xl border border-info/20
          bg-info/5 p-4 text-sm text-info"
        >
          <LuInfo className="size-5 shrink-0" />
          {message}
        </div>
      )}

      {/* Actions */}

      <div
        className="flex flex-col gap-3
      rounded-2xl border border-border
      bg-surface p-4 sm:flex-row
      sm:items-center sm:justify-end"
      >
        <Link
          href={backHref}
          className="flex h-12 items-center
          justify-center rounded-xl border
          border-border px-6 text-sm
          hover:bg-surface-elevated"
        >
          انصراف
        </Link>

        <Button type="submit" size="lg">
          {isEdit ? (
            <LuSave className="size-5" />
          ) : (
            <LuSend className="size-5" />
          )}

          {isEdit ? "ذخیره تغییرات" : "انتشار آگهی"}
        </Button>
      </div>
    </form>
  );
}

export default PostForm;
