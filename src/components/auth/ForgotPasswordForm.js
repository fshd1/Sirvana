"use client";

import Link from "next/link";
import { LuLogIn, LuMail, LuSend } from "react-icons/lu";
import Input from "../ui/Input";

function ForgotPasswordForm() {
  function handleSubmit(event) {
    event.preventDefault();
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-6">
      <Input
        id="email"
        name="email"
        label="ایمیل"
        type="email"
        icon={LuMail}
        placeholder="ایمیل خود را وارد کنید"
        autoComplete="email"
        dir="ltr"
        className="text-left placeholder:text-right"
        required
      />

      <button
        type="submit"
        className="flex h-12 w-full items-center justify-center
        gap-2 rounded-xl bg-primary text-white font-bold
        hover:bg-primary-hover transition-colors"
      >
        <LuSend className="size-5" aria-hidden="true" />
        ارسال لینک بازیابی
      </button>

      <div className="flex items-center gap-3">
        <span className="h-px flex-1 bg-border" />

        <span className="text-center text-xs sm:text-sm text-muted">
          رمز عبور خود را به خاطر دارید؟
        </span>

        <span className="h-px flex-1 bg-border" />
      </div>

      <Link
        href="/login"
        className="flex h-12 w-full items-center justify-center
        gap-2 rounded-xl border border-primary text-primary
        font-medium hover:bg-primary/10 transition-colors"
      >
        <LuLogIn className="size-5" aria-hidden="true" />
        ورود به حساب کاربری
      </Link>
    </form>
  );
}

export default ForgotPasswordForm;
