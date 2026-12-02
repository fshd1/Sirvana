"use client";

import { useState } from "react";
import { LuCheck, LuHandshake, LuShare2 } from "react-icons/lu";

function PlayerProfileActions() {
  const [shareMessage, setShareMessage] = useState("");

  async function handleShare() {
    try {
      await navigator.clipboard.writeText(window.location.href);

      setShareMessage("لینک پروفایل کپی شد");
    } catch {
      setShareMessage("کپی لینک امکان‌پذیر نبود");
    }
  }

  return (
    <div className="flex w-full flex-col gap-2 sm:w-auto">
      <div className="flex w-full items-center gap-3">
        <button
          type="button"
          disabled
          title="این قابلیت به‌زودی فعال می‌شود"
          className="flex h-12 flex-1 items-center
          justify-center gap-2 rounded-xl bg-primary
          px-5 text-sm font-bold text-white
          transition-colors disabled:opacity-70"
        >
          <LuHandshake className="size-5 shrink-0" aria-hidden="true" />
          ارسال درخواست همکاری
        </button>

        <button
          type="button"
          onClick={handleShare}
          aria-label="کپی لینک پروفایل"
          className="flex size-12 shrink-0 items-center
          justify-center rounded-xl border border-border
          bg-surface-elevated text-muted
          transition-colors hover:border-primary hover:text-primary"
        >
          {shareMessage === "لینک پروفایل کپی شد" ? (
            <LuCheck className="size-5" />
          ) : (
            <LuShare2 className="size-5" />
          )}
        </button>
      </div>

      <p aria-live="polite" className="text-xs text-muted">
        {shareMessage}
      </p>
    </div>
  );
}

export default PlayerProfileActions;
