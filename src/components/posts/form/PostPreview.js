import Image from "next/image";

import { LuClock, LuEye, LuGamepad2, LuInfo, LuShield } from "react-icons/lu";

import ProfilePanel from "../../profile/ProfilePanel";

import {
  PLAYER_PLAY_TIMES,
  PLAYER_RANKS,
  PLAYER_ROLES,
} from "../../../constants/playerFilters";

function getLabel(options, value) {
  return options.find((item) => item.value === value)?.label || "انتخاب نشده";
}

function PostPreview({ form, author }) {
  const isLft = form.type === "lft";

  const details = [
    {
      icon: LuShield,
      value: getLabel(PLAYER_RANKS, form.rank),
    },
    {
      icon: LuGamepad2,
      value: getLabel(PLAYER_ROLES, form.role),
    },
    {
      icon: LuClock,
      value: getLabel(PLAYER_PLAY_TIMES, form.playTime),
    },
  ];

  return (
    <ProfilePanel title="پیش‌نمایش آگهی" icon={LuEye}>
      <div className="flex min-w-0 flex-col gap-4">
        <article
          className="flex min-w-0 flex-col
        gap-4 rounded-2xl border border-border
        bg-surface-elevated/30 p-4"
        >
          <div className="flex items-center gap-3">
            <div
              className="relative size-12 shrink-0
            overflow-hidden rounded-xl border
            border-border"
            >
              <Image
                src={author.avatar}
                alt={author.username}
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="truncate text-sm font-bold">{author.username}</h3>

              <span className="text-xs text-muted">پیش‌نویس آگهی</span>
            </div>

            <span
              className={`rounded-lg px-3 py-1.5
              text-xs font-bold ${
                isLft ? "bg-success/10 text-success" : "bg-info/10 text-info"
              }`}
            >
              {isLft ? "LFT" : "LFP"}
            </span>
          </div>

          <h3
            className="wrap-break-word
          text-sm font-bold leading-7"
          >
            {form.title.trim() || "عنوان آگهی شما"}
          </h3>

          <p
            className="line-clamp-3 wrap-break-word
          text-xs leading-7 text-muted"
          >
            {form.description.trim() ||
              "توضیحات آگهی شما در این قسمت نمایش داده می‌شود."}
          </p>

          <div className="grid grid-cols-2 gap-2">
            {details.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="flex min-w-0 items-center
                  gap-2 rounded-lg border border-border
                  bg-surface p-3 text-xs"
                >
                  <Icon
                    className="size-4
                  shrink-0 text-primary"
                  />

                  <span className="wrap-break-word">{item.value}</span>
                </div>
              );
            })}
          </div>

          <div
            className="flex items-center
          justify-between border-t border-border pt-3"
          >
            <span className="text-xs text-muted">MMR</span>

            <span className="text-sm font-bold">
              {form.mmr !== "" && Number.isFinite(Number(form.mmr))
                ? Number(form.mmr).toLocaleString("fa-IR")
                : "—"}
            </span>
          </div>
        </article>

        <div
          className="flex items-start gap-2
        text-xs leading-7 text-muted"
        >
          <LuInfo className="mt-1 size-4 shrink-0" />
          این پیش‌نمایش با تغییر اطلاعات فرم به‌صورت خودکار به‌روزرسانی می‌شود.
        </div>
      </div>
    </ProfilePanel>
  );
}

export default PostPreview;
