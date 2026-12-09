"use client";

import { useEffect, useRef, useState } from "react";

import Image from "next/image";

import { LuCamera, LuImage, LuRotateCcw, LuShield } from "react-icons/lu";

import ProfilePanel from "../../profile/ProfilePanel";

import { TEAM_IMAGE_TYPES, TEAM_LIMITS } from "../../../constants/teamForm";

function TeamFormImages({ logo, cover, onChange }) {
  const logoInputRef = useRef(null);
  const coverInputRef = useRef(null);

  const [logoPreview, setLogoPreview] = useState(logo);
  const [coverPreview, setCoverPreview] = useState(cover);
  const [error, setError] = useState("");

  useEffect(() => {
    return () => {
      if (logoPreview?.startsWith("blob:")) {
        URL.revokeObjectURL(logoPreview);
      }
    };
  }, [logoPreview]);

  useEffect(() => {
    return () => {
      if (coverPreview?.startsWith("blob:")) {
        URL.revokeObjectURL(coverPreview);
      }
    };
  }, [coverPreview]);

  function handleImageChange(event, type) {
    const file = event.target.files?.[0];

    event.target.value = "";

    if (!file) return;

    if (!TEAM_IMAGE_TYPES.includes(file.type)) {
      setError("فرمت تصویر باید JPG، PNG یا WebP باشد.");
      return;
    }

    const maxSize =
      type === "logo" ? TEAM_LIMITS.logoSize : TEAM_LIMITS.coverSize;

    if (file.size > maxSize) {
      setError(
        type === "logo"
          ? "حجم لوگو نباید بیشتر از ۲ مگابایت باشد."
          : "حجم بنر نباید بیشتر از ۵ مگابایت باشد.",
      );

      return;
    }

    const preview = URL.createObjectURL(file);

    setError("");

    if (type === "logo") {
      setLogoPreview(preview);
    } else {
      setCoverPreview(preview);
    }

    onChange(type, file);
  }

  function resetImage(type) {
    if (type === "logo") {
      setLogoPreview(null);
    } else {
      setCoverPreview(null);
    }

    onChange(type, null);
    setError("");
  }

  return (
    <ProfilePanel title="تصاویر تیم" icon={LuImage}>
      <div className="flex flex-col gap-5">
        <input
          ref={logoInputRef}
          type="file"
          accept={TEAM_IMAGE_TYPES.join(",")}
          hidden
          onChange={(event) => handleImageChange(event, "logo")}
        />

        <input
          ref={coverInputRef}
          type="file"
          accept={TEAM_IMAGE_TYPES.join(",")}
          hidden
          onChange={(event) => handleImageChange(event, "cover")}
        />

        {/* Team Cover */}

        <div className="relative h-44 overflow-hidden rounded-2xl border border-border bg-surface-elevated sm:h-56 lg:h-64">
          {coverPreview ? (
            <Image
              src={coverPreview}
              alt="پیش‌نمایش بنر تیم"
              fill
              sizes="100vw"
              unoptimized={coverPreview.startsWith("blob:")}
              className="object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-linear-to-l from-primary/10 to-surface-elevated">
              <LuShield className="size-24 text-primary/20" />
            </div>
          )}

          <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />

          <button
            type="button"
            onClick={() => coverInputRef.current?.click()}
            className="absolute inset-e-3 top-3 flex items-center gap-2 rounded-xl bg-black/60 px-4 py-3 text-xs text-white backdrop-blur-sm transition-colors hover:bg-black/80"
          >
            <LuCamera className="size-4" />
            انتخاب بنر
          </button>
        </div>

        {/* Team Logo */}

        <div className="relative -mt-16 flex flex-wrap items-end justify-between gap-4 px-4">
          <div className="relative size-28 rounded-3xl border-4 border-surface bg-surface-elevated sm:size-36">
            <div className="relative flex size-full items-center justify-center overflow-hidden rounded-[20px]">
              {logoPreview ? (
                <Image
                  src={logoPreview}
                  alt="پیش‌نمایش لوگوی تیم"
                  fill
                  sizes="144px"
                  unoptimized={logoPreview.startsWith("blob:")}
                  className="object-cover"
                />
              ) : (
                <LuShield className="size-14 text-primary" />
              )}
            </div>

            <button
              type="button"
              aria-label="انتخاب لوگوی تیم"
              onClick={() => logoInputRef.current?.click()}
              className="absolute -bottom-1 -inset-e-1 flex size-10 items-center justify-center rounded-xl border-2 border-surface bg-primary text-primary-foreground hover:bg-primary-hover"
            >
              <LuCamera className="size-5" />
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {logoPreview && (
              <button
                type="button"
                onClick={() => resetImage("logo")}
                className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs text-muted hover:text-danger"
              >
                <LuRotateCcw className="size-4" />
                حذف لوگو
              </button>
            )}

            {coverPreview && (
              <button
                type="button"
                onClick={() => resetImage("cover")}
                className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs text-muted hover:text-danger"
              >
                <LuRotateCcw className="size-4" />
                حذف بنر
              </button>
            )}
          </div>
        </div>

        <div className="grid gap-3 text-xs leading-7 text-muted sm:grid-cols-2">
          <p>لوگو: تصویر مربعی، حداکثر ۲ مگابایت.</p>

          <p>بنر: تصویر افقی، حداکثر ۵ مگابایت.</p>
        </div>

        {error && (
          <p
            role="alert"
            className="rounded-xl border border-danger/20 bg-danger/5 p-3 text-xs leading-7 text-danger"
          >
            {error}
          </p>
        )}
      </div>
    </ProfilePanel>
  );
}

export default TeamFormImages;
