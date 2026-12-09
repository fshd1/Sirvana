"use client";

import { useEffect, useRef } from "react";

import {
  LuEye,
  LuTrophy,
  LuUsers,
  LuWifi,
  LuMapPin,
  LuCalendarDays,
} from "react-icons/lu";

import { SiDota2 } from "react-icons/si";

import ProfilePanel from "../../profile/ProfilePanel";

import { TOURNAMENT_FORMATS } from "../../../constants/tournaments";

import { formatTournamentDate } from "../../../utils/tournament";

function PreviewImage({ image }) {
  const imageRef = useRef(null);

  useEffect(() => {
    if (!image || typeof image === "string") return;

    const url = URL.createObjectURL(image);
    const element = imageRef.current;

    if (element) {
      element.style.backgroundImage = `url("${url}")`;
    }

    return () => {
      if (element) {
        element.style.backgroundImage = "";
      }

      URL.revokeObjectURL(url);
    };
  }, [image]);

  return (
    <div
      ref={imageRef}
      style={
        typeof image === "string"
          ? { backgroundImage: `url("${image}")` }
          : undefined
      }
      className="relative isolate flex h-44 items-end overflow-hidden bg-[#151925] bg-cover bg-center p-4"
    >
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/70 to-transparent" />

      <div className="flex items-center gap-2 text-white">
        <SiDota2 className="size-7 text-red-400" />

        <span className="text-sm font-black">DOTA 2</span>
      </div>
    </div>
  );
}

function TournamentFormPreview({ values, organizer }) {
  const format = TOURNAMENT_FORMATS.find(
    (item) => item.value === values.format,
  );

  return (
    <ProfilePanel title="پیش‌نمایش تورنمنت" icon={LuEye}>
      <article className="overflow-hidden rounded-2xl border border-border bg-surface">
        <PreviewImage image={values.image} />

        <div className="flex flex-col gap-5 p-4">
          <span className="w-fit rounded-lg bg-surface-elevated px-3 py-2 text-xs text-muted">
            پیش‌نمایش
          </span>

          <h3 className="text-base font-bold wrap-break-word">
            {values.title.trim() || "نام تورنمنت شما"}
          </h3>

          <p className="text-xs leading-7 text-muted wrap-break-word">
            {values.description.trim() ||
              "توضیحات کوتاه تورنمنت در این قسمت نمایش داده می‌شود."}
          </p>

          <span className="text-xs text-muted">
            برگزارکننده: {organizer?.username || "شما"}
          </span>

          <div className="flex items-center gap-3 rounded-xl border border-warning/20 bg-warning/5 p-4">
            <LuTrophy className="size-7 shrink-0 text-warning" />

            <div className="flex min-w-0 flex-col gap-2">
              <span className="text-xs text-muted">مجموع جوایز</span>

              <span className="font-black text-warning">
                {(Number(values.prizePool) || 0).toLocaleString("fa-IR")}
                {" تومان"}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-xs text-muted">
            <span className="flex items-center gap-2">
              <LuUsers className="size-4 text-primary" />

              {Number(values.maxTeams).toLocaleString("fa-IR")}
              {" تیم"}
            </span>

            <span className="flex items-center gap-2">
              {values.isOnline ? (
                <LuWifi className="size-4 text-primary" />
              ) : (
                <LuMapPin className="size-4 text-primary" />
              )}

              {values.isOnline ? "آنلاین" : "حضوری"}
            </span>
          </div>

          <div className="rounded-lg bg-surface-elevated p-3 text-center text-xs text-muted">
            {format?.label}
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex justify-between text-xs">
              <span className="text-muted">ظرفیت ثبت‌نام</span>

              <span>
                ۰ از {Number(values.maxTeams).toLocaleString("fa-IR")}
              </span>
            </div>

            <div className="h-2 rounded-full bg-surface-elevated" />
          </div>

          <div className="flex items-center gap-2 border-t border-border pt-4 text-xs text-muted">
            <LuCalendarDays className="size-4 shrink-0" />

            {values.startDate
              ? formatTournamentDate(`${values.startDate}+03:30`)
              : "تاریخ شروع اعلام نشده"}
          </div>

          <div className="rounded-xl bg-primary/10 p-3 text-center text-xs font-bold text-primary">
            ثبت‌نام در تورنمنت
          </div>
        </div>
      </article>
    </ProfilePanel>
  );
}

export default TournamentFormPreview;
