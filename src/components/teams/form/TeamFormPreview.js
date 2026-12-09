"use client";

import { useEffect, useState } from "react";

import Image from "next/image";

import { LuShield, LuEye, LuUsers, LuClock, LuMapPin } from "react-icons/lu";

import ProfilePanel from "../../profile/ProfilePanel";

import { PLAYER_PLAY_TIMES } from "../../../constants/playerFilters";

function TeamLogoPreview({ logo }) {
  const [preview] = useState(() => {
    if (typeof logo === "string") {
      return logo;
    }

    return null;
  });

  const [filePreview, setFilePreview] = useState(null);

  useEffect(() => {
    if (!(logo instanceof File)) return;

    const url = URL.createObjectURL(logo);

    // فقط مدیریت منبع خارجی تصویر
    const image = new window.Image();

    image.onload = () => {
      setFilePreview(url);
    };

    image.src = url;

    return () => {
      image.onload = null;
      URL.revokeObjectURL(url);
    };
  }, [logo]);

  const src = logo instanceof File ? filePreview : preview;

  return (
    <div className="relative flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-primary/20 bg-primary/10 text-primary">
      {src ? (
        <Image
          src={src}
          alt="پیش‌نمایش لوگوی تیم"
          fill
          sizes="64px"
          unoptimized={src.startsWith("blob:")}
          className="object-cover"
        />
      ) : (
        <LuShield className="size-8" />
      )}
    </div>
  );
}

function TeamFormPreview({ form, membersCount = 1 }) {
  const playTimeLabel =
    PLAYER_PLAY_TIMES.find((time) => time.value === form.playTime)?.label ||
    "تعیین نشده";

  return (
    <ProfilePanel title="پیش‌نمایش تیم" icon={LuEye}>
      <div className="flex min-w-0 flex-col gap-5 rounded-2xl border border-border bg-surface-elevated/30 p-4">
        <div className="flex min-w-0 items-center gap-3">
          <TeamLogoPreview
            key={
              typeof form.logo === "string"
                ? form.logo
                : form.logo
                  ? `${form.logo.name}-${form.logo.lastModified}`
                  : "empty"
            }
            logo={form.logo}
          />

          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <h3 dir="ltr" className="truncate text-start font-bold">
              {form.name || "Your Team Name"}
            </h3>

            <span
              dir="ltr"
              className="w-fit rounded-md bg-surface px-2 py-1 text-xs text-muted"
            >
              [{form.tag || "TAG"}]
            </span>
          </div>
        </div>

        <span
          className={`flex w-fit items-center gap-2 rounded-lg px-3 py-2 text-xs ${
            form.isRecruiting
              ? "bg-success/10 text-success"
              : "bg-surface text-muted"
          }`}
        >
          <span className="size-2 rounded-full bg-current" />

          {form.isRecruiting ? "در حال جذب بازیکن" : "جذب بازیکن بسته است"}
        </span>

        <p className="line-clamp-3 wrap-break-word text-sm leading-7 text-muted">
          {form.description ||
            "توضیحات کوتاه تیم شما در این قسمت نمایش داده خواهد شد."}
        </p>

        <div className="flex flex-col gap-4 border-y border-border py-4">
          <div className="flex items-center justify-between gap-3 text-xs">
            <span className="flex items-center gap-2 text-muted">
              <LuUsers className="size-4" />
              ترکیب اصلی
            </span>

            <span className="font-bold">
              {membersCount.toLocaleString("fa-IR")}
              {" از ۵ بازیکن"}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 text-xs">
            <span className="flex items-center gap-2 text-muted">
              <LuClock className="size-4" />
              زمان تمرین
            </span>

            <span className="font-medium">{playTimeLabel}</span>
          </div>

          <div className="flex items-center justify-between gap-3 text-xs">
            <span className="flex items-center gap-2 text-muted">
              <LuMapPin className="size-4" />
              موقعیت
            </span>

            <span className="max-w-32 truncate font-medium">
              {form.location || "تعیین نشده"}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <span className="text-xs text-muted">ظرفیت ترکیب اصلی</span>

          <div className="h-2 overflow-hidden rounded-full bg-surface">
            <div
              style={{
                width: `${Math.min(100, (membersCount / 5) * 100)}%`,
              }}
              className="h-full rounded-full bg-primary transition-all"
            />
          </div>
        </div>
      </div>
    </ProfilePanel>
  );
}

export default TeamFormPreview;
