"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";

import Link from "next/link";

import { LuUserRoundPlus, LuShare2, LuCheck } from "react-icons/lu";

import Button from "../../ui/Button";

function TeamDetailsActions({ team }) {
  const { status } = useSession();

  const [requested, setRequested] = useState(false);
  const [message, setMessage] = useState("");

  function handleRequest() {
    if (status !== "authenticated" || !team.isRecruiting || requested) {
      return;
    }

    setRequested(true);

    setMessage("درخواست عضویت به‌صورت آزمایشی ثبت شد.");
  }

  async function handleShare() {
    try {
      await navigator.clipboard.writeText(window.location.href);

      setMessage("لینک تیم کپی شد.");
    } catch {
      setMessage("امکان کپی لینک وجود ندارد.");
    }
  }

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <div className="flex flex-wrap items-center gap-3">
        {status === "unauthenticated" && team.isRecruiting ? (
          <Link
            href="/login"
            className="flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-primary-foreground hover:bg-primary-hover"
          >
            <LuUserRoundPlus className="size-5" />
            ورود برای عضویت
          </Link>
        ) : (
          <Button
            type="button"
            disabled={
              status !== "authenticated" || !team.isRecruiting || requested
            }
            onClick={handleRequest}
          >
            {requested ? (
              <LuCheck className="size-5" />
            ) : (
              <LuUserRoundPlus className="size-5" />
            )}

            {requested
              ? "درخواست ثبت شد"
              : team.isRecruiting
                ? "درخواست عضویت"
                : "عضوگیری بسته است"}
          </Button>
        )}

        <Button type="button" variant="outline" onClick={handleShare}>
          <LuShare2 className="size-5" />
          اشتراک‌گذاری
        </Button>
      </div>

      {message && (
        <p role="status" className="text-xs leading-6 text-muted">
          {message}
        </p>
      )}
    </div>
  );
}

export default TeamDetailsActions;
