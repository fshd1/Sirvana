"use client";

import Link from "next/link";
import { useState } from "react";
import {
  LuEye,
  LuEyeOff,
  LuLock,
  LuLogIn,
  LuMail,
  LuUserPlus,
} from "react-icons/lu";

import Input from "../ui/Input";

function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-6">
      <Input
        id="email"
        name="email"
        label="ایمیل"
        dir="ltr"
        type="email"
        icon={LuMail}
        placeholder="ایمیل خود را وارد کنید"
        autoComplete="email"
        required
        className="text-left placeholder:text-right"
      />

      <Input
        id="password"
        name="password"
        label="رمز عبور"
        dir="ltr"
        type={showPassword ? "text" : "password"}
        icon={LuLock}
        placeholder="رمز عبور خود را وارد کنید"
        autoComplete="current-password"
        required
        endAdornment={
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "مخفی کردن رمز عبور" : "نمایش رمز عبور"}
            className="shrink-0 text-muted hover:text-foreground transition-colors text-left placeholder:text-right"
          >
            {showPassword ? (
              <LuEye className="size-5" />
            ) : (
              <LuEyeOff className="size-5" />
            )}
          </button>
        }
      />

      <div className="flex justify-end">
        <Link
          href="/forgot-password"
          className="text-sm font-medium text-primary
    hover:text-primary-hover transition-colors"
        >
          فراموشی رمز عبور؟
        </Link>
      </div>

      <button
        type="submit"
        className="flex h-12 w-full items-center justify-center
        gap-2 rounded-xl bg-primary text-white font-bold
        hover:bg-primary-hover transition-colors"
      >
        <LuLogIn className="size-5" aria-hidden="true" />
        ورود
      </button>

      <div className="flex items-center gap-3">
        <span className="h-px flex-1 bg-border" />

        <span className="shrink-0 text-sm text-muted">حساب کاربری ندارید؟</span>

        <span className="h-px flex-1 bg-border" />
      </div>

      <Link
        href="/register"
        className="flex h-12 w-full items-center justify-center
        gap-2 rounded-xl border border-primary text-primary
        font-medium hover:bg-primary/10 transition-colors"
      >
        <LuUserPlus className="size-5" aria-hidden="true" />
        ثبت‌نام در سیروانا
      </Link>
    </form>
  );
}

export default LoginForm;
