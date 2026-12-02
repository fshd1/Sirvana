"use client";

import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import {
  LuCircleAlert,
  LuEye,
  LuEyeOff,
  LuLoaderCircle,
  LuLock,
  LuLogIn,
  LuMail,
  LuUserPlus,
} from "react-icons/lu";

import Input from "../ui/Input";

function LoginForm() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    if (loading) return;

    const formData = new FormData(event.currentTarget);

    const email = String(formData.get("email") || "")
      .trim()
      .toLowerCase();

    const password = String(formData.get("password") || "");

    setError("");
    setLoading(true);

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error || !result?.ok) {
        setError(
          result?.error === "CredentialsSignin"
            ? "ایمیل یا رمز عبور اشتباه است."
            : "ورود ناموفق بود. دوباره تلاش کنید.",
        );

        return;
      }

      router.replace("/profile");
      router.refresh();
    } catch {
      setError("خطایی رخ داده است. دوباره تلاش کنید.");
    } finally {
      setLoading(false);
    }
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
        disabled={loading}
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
        disabled={loading}
        className="text-left placeholder:text-right"
        endAdornment={
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "مخفی کردن رمز عبور" : "نمایش رمز عبور"}
            className="shrink-0 text-muted transition-colors hover:text-foreground"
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
          className="text-sm font-medium text-primary transition-colors hover:text-primary-hover"
        >
          فراموشی رمز عبور؟
        </Link>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-center gap-3 rounded-xl
          border border-danger/30 bg-danger/10 p-3
          text-sm text-danger"
        >
          <LuCircleAlert className="size-5 shrink-0" />

          <p>{error}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        aria-busy={loading}
        className="flex h-12 w-full items-center justify-center
        gap-2 rounded-xl bg-primary font-bold text-white
        transition-colors hover:bg-primary-hover
        disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? (
          <>
            <LuLoaderCircle className="size-5 animate-spin" />
            در حال ورود...
          </>
        ) : (
          <>
            <LuLogIn className="size-5" aria-hidden="true" />
            ورود
          </>
        )}
      </button>

      <div className="flex items-center gap-3">
        <span className="h-px flex-1 bg-border" />

        <span className="shrink-0 text-sm text-muted">حساب کاربری ندارید؟</span>

        <span className="h-px flex-1 bg-border" />
      </div>

      <Link
        href="/register"
        className="flex h-12 w-full items-center justify-center
        gap-2 rounded-xl border border-primary font-medium
        text-primary transition-colors hover:bg-primary/10"
      >
        <LuUserPlus className="size-5" aria-hidden="true" />
        ثبت‌نام در سیروانا
      </Link>
    </form>
  );
}

export default LoginForm;
