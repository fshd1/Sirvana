"use client";

import Link from "next/link";
import { useState } from "react";
import { LuCheck, LuEye, LuEyeOff, LuLock, LuLogIn } from "react-icons/lu";

import Input from "../ui/Input";

function ResetPasswordForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-6">
      <Input
        id="password"
        name="password"
        label="رمز عبور جدید"
        type={showPassword ? "text" : "password"}
        icon={LuLock}
        placeholder="رمز عبور جدید را وارد کنید"
        autoComplete="new-password"
        dir="ltr"
        className="text-left placeholder:text-right"
        required
        endAdornment={
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "مخفی کردن رمز عبور" : "نمایش رمز عبور"}
            className="shrink-0 text-muted hover:text-foreground transition-colors"
          >
            {showPassword ? (
              <LuEye className="size-5" aria-hidden="true" />
            ) : (
              <LuEyeOff className="size-5" aria-hidden="true" />
            )}
          </button>
        }
      />

      <Input
        id="confirmPassword"
        name="confirmPassword"
        label="تکرار رمز عبور"
        type={showConfirmPassword ? "text" : "password"}
        icon={LuLock}
        placeholder="رمز عبور را دوباره وارد کنید"
        autoComplete="new-password"
        dir="ltr"
        className="text-left placeholder:text-right"
        required
        endAdornment={
          <button
            type="button"
            onClick={() => setShowConfirmPassword((prev) => !prev)}
            aria-label={
              showConfirmPassword
                ? "مخفی کردن تکرار رمز عبور"
                : "نمایش تکرار رمز عبور"
            }
            className="shrink-0 text-muted hover:text-foreground transition-colors"
          >
            {showConfirmPassword ? (
              <LuEye className="size-5" aria-hidden="true" />
            ) : (
              <LuEyeOff className="size-5" aria-hidden="true" />
            )}
          </button>
        }
      />

      <button
        type="submit"
        className="flex h-12 w-full items-center justify-center
        gap-2 rounded-xl bg-primary text-white font-bold
        hover:bg-primary-hover transition-colors"
      >
        <LuCheck className="size-5" aria-hidden="true" />
        تغییر رمز عبور
      </button>

      <Link
        href="/login"
        className="flex h-12 w-full items-center justify-center
        gap-2 rounded-xl border border-primary text-primary
        font-medium hover:bg-primary/10 transition-colors"
      >
        <LuLogIn className="size-5" aria-hidden="true" />
        بازگشت به ورود
      </Link>
    </form>
  );
}

export default ResetPasswordForm;
