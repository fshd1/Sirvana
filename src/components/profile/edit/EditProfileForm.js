"use client";

import Link from "next/link";
import { useState } from "react";

import { LuArrowRight, LuInfo, LuSave } from "react-icons/lu";

import Button from "../../ui/Button";
import EditProfileContacts from "./EditProfileContacts";
import EditProfileGaming from "./EditProfileGaming";
import EditProfileImages from "./EditProfileImages";
import EditProfilePersonal from "./EditProfilePersonal";

function EditProfileForm({ initialProfile }) {
  const [form, setForm] = useState(initialProfile);
  const [message, setMessage] = useState("");

  function updateField(name, value) {
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setMessage("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    setMessage(
      "فرم بررسی شد. ذخیره دائمی اطلاعات در مرحله اتصال به API فعال خواهد شد.",
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex min-w-0 flex-col gap-6">
      <div
        className="flex flex-col gap-4 sm:flex-row
      sm:items-center sm:justify-between"
      >
        <div className="flex flex-col gap-2">
          <h1 className="text-xl font-bold lg:text-2xl">ویرایش پروفایل</h1>

          <p className="text-sm leading-7 text-muted">
            اطلاعات بازیکن و ظاهر پروفایل خود را مدیریت کنید.
          </p>
        </div>

        <Link
          href="/profile"
          className="flex items-center gap-2 text-sm
          text-muted transition-colors hover:text-primary"
        >
          <LuArrowRight className="size-5" />
          بازگشت به پروفایل
        </Link>
      </div>

      <EditProfileImages avatar={form.avatar} cover={form.cover} />

      <div
        className="grid min-w-0 gap-6
      lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]"
      >
        <div className="flex min-w-0 flex-col gap-6">
          <EditProfilePersonal form={form} updateField={updateField} />

          <EditProfileGaming form={form} updateField={updateField} />
        </div>

        <div className="flex min-w-0 flex-col gap-6">
          <EditProfileContacts form={form} updateField={updateField} />
        </div>
      </div>

      {message && (
        <div
          role="status"
          className="flex items-center gap-3 rounded-xl
          border border-info/30 bg-info/10 p-4
          text-sm text-info"
        >
          <LuInfo className="size-5 shrink-0" />
          {message}
        </div>
      )}

      <div
        className="flex flex-col gap-3 rounded-2xl
      border border-border bg-surface p-4
      sm:flex-row sm:items-center sm:justify-end"
      >
        <Link
          href="/profile"
          className="flex h-12 items-center justify-center
          rounded-lg border border-border px-6 text-sm
          transition-colors hover:bg-surface-elevated"
        >
          انصراف
        </Link>

        <Button type="submit" size="lg">
          <LuSave className="size-5" />
          ذخیره تغییرات
        </Button>
      </div>
    </form>
  );
}

export default EditProfileForm;
