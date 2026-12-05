"use client";

import { useSession } from "next-auth/react";
import Link from "next/link";
import { useState } from "react";

import {
  LuCheck,
  LuFlag,
  LuInfo,
  LuLogIn,
  LuSend,
  LuShare2,
  LuShieldCheck,
} from "react-icons/lu";

import ProfilePanel from "../../profile/ProfilePanel";
import Button from "../../ui/Button";

function PostDetailsActions({ post }) {
  const { status } = useSession();

  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const isLft = post.type === "lft";

  function handleRequest() {
    setMessage(
      "ارسال درخواست همکاری در مرحله پیاده‌سازی منطق اصلی فعال خواهد شد.",
    );
  }

  function handleReport() {
    setMessage("امکان گزارش آگهی در نسخه نهایی فعال خواهد شد.");
  }

  async function handleShare() {
    try {
      await navigator.clipboard.writeText(window.location.href);

      setCopied(true);
      setMessage("لینک آگهی کپی شد.");
    } catch {
      setCopied(false);
      setMessage("کپی لینک ناموفق بود. لینک را از نوار آدرس مرورگر کپی کنید.");
    }
  }

  return (
    <ProfilePanel title="همکاری" icon={LuSend}>
      <div className="flex min-w-0 flex-col gap-4">
        <p className="text-sm leading-7 text-muted">
          {isLft
            ? "اگر این بازیکن برای تیم شما مناسب است، درخواست همکاری ارسال کنید."
            : "اگر شرایط مورد نیاز این تیم را دارید، درخواست عضویت ارسال کنید."}
        </p>

        {status === "loading" ? (
          <Button type="button" disabled className="w-full">
            در حال بررسی حساب کاربری...
          </Button>
        ) : status === "authenticated" ? (
          <Button
            type="button"
            onClick={handleRequest}
            size="lg"
            className="w-full"
          >
            <LuSend className="size-5" />

            {isLft ? "ارسال درخواست همکاری" : "ارسال درخواست عضویت"}
          </Button>
        ) : (
          <Link
            href="/login"
            className="flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-bold text-white transition-colors hover:bg-primary-hover"
          >
            <LuLogIn className="size-5" />
            ورود برای ارسال درخواست
          </Link>
        )}

        <Button
          type="button"
          variant="outline"
          onClick={handleShare}
          className="w-full"
        >
          {copied ? (
            <LuCheck className="size-5 text-success" />
          ) : (
            <LuShare2 className="size-5" />
          )}

          {copied ? "لینک کپی شد" : "اشتراک‌گذاری آگهی"}
        </Button>

        <div className="flex items-start gap-3 rounded-xl border border-success/20 bg-success/5 p-3">
          <LuShieldCheck className="mt-1 size-5 shrink-0 text-success" />

          <p className="text-xs leading-7 text-muted">
            اطلاعات ارتباطی بازیکنان تنها پس از پذیرش درخواست همکاری و با رضایت
            طرفین در اختیار یکدیگر قرار خواهد گرفت.
          </p>
        </div>

        {message && (
          <div
            role="status"
            className="flex items-start gap-2 rounded-xl border border-info/20 bg-info/5 p-3 text-xs leading-7 text-info"
          >
            <LuInfo className="mt-1 size-4 shrink-0" />
            {message}
          </div>
        )}

        <button
          type="button"
          onClick={handleReport}
          className="flex items-center justify-center gap-2 border-t border-border pt-4 text-xs text-muted transition-colors hover:text-danger"
        >
          <LuFlag className="size-4" />
          گزارش آگهی
        </button>
      </div>
    </ProfilePanel>
  );
}

export default PostDetailsActions;
