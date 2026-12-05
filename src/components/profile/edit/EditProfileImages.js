"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { LuCamera, LuImage, LuRotateCcw } from "react-icons/lu";

import ProfilePanel from "../ProfilePanel";

function EditProfileImages({ avatar, cover }) {
  const avatarInput = useRef(null);
  const coverInput = useRef(null);

  const [avatarFile, setAvatarFile] = useState(null);
  const [coverFile, setCoverFile] = useState(null);

  const [avatarPreview, setAvatarPreview] = useState(avatar);
  const [coverPreview, setCoverPreview] = useState(cover);
  const [error, setError] = useState("");

  useEffect(() => {
    return () => {
      if (avatarPreview.startsWith("blob:")) {
        URL.revokeObjectURL(avatarPreview);
      }
    };
  }, [avatarPreview]);

  useEffect(() => {
    return () => {
      if (coverPreview.startsWith("blob:")) {
        URL.revokeObjectURL(coverPreview);
      }
    };
  }, [coverPreview]);

  function handleImageChange(event, type) {
    const file = event.target.files?.[0];

    if (!file) return;

    event.target.value = "";

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setError("فرمت تصویر باید JPG، PNG یا WebP باشد.");
      return;
    }

    const maxSize = type === "avatar" ? 2 * 1024 * 1024 : 5 * 1024 * 1024;

    if (file.size > maxSize) {
      setError(
        type === "avatar"
          ? "حجم آواتار نباید بیشتر از ۲ مگابایت باشد."
          : "حجم بنر نباید بیشتر از ۵ مگابایت باشد.",
      );

      return;
    }

    const previewUrl = URL.createObjectURL(file);

    setError("");

    if (type === "avatar") {
      setAvatarFile(file);
      setAvatarPreview(previewUrl);
    } else {
      setCoverFile(file);
      setCoverPreview(previewUrl);
    }
  }

  function resetImages() {
    setAvatarFile(null);
    setCoverFile(null);
    setAvatarPreview(avatar);
    setCoverPreview(cover);
    setError("");
  }

  return (
    <ProfilePanel title="تصاویر پروفایل" icon={LuImage}>
      <input
        ref={avatarInput}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(event) => handleImageChange(event, "avatar")}
      />

      <input
        ref={coverInput}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(event) => handleImageChange(event, "cover")}
      />

      <div
        className="relative h-44 overflow-hidden
      rounded-xl sm:h-56 lg:h-72"
      >
        <Image
          src={coverPreview}
          alt="پیش‌نمایش بنر پروفایل"
          fill
          unoptimized={Boolean(coverFile)}
          sizes="(max-width: 768px) 100vw, 1440px"
          className="object-cover"
        />

        <div
          className="absolute inset-0
        bg-linear-to-t from-black/60 to-transparent"
        />

        <button
          type="button"
          onClick={() => coverInput.current?.click()}
          className="absolute inset-e-3 top-3 flex items-center
          gap-2 rounded-lg border border-white/20
          bg-black/60 px-3 py-2 text-xs text-white
          backdrop-blur-md transition-colors
          hover:bg-black/80 sm:text-sm"
        >
          <LuCamera className="size-4" />
          تغییر بنر
        </button>
      </div>

      <div
        className="relative z-10 -mt-12 flex flex-col
      gap-4 px-3 sm:flex-row sm:items-end"
      >
        <div
          className="relative size-28 shrink-0
        rounded-2xl border-4 border-surface
        bg-surface-elevated sm:size-36"
        >
          <Image
            src={avatarPreview}
            alt="پیش‌نمایش آواتار"
            fill
            unoptimized={Boolean(avatarFile)}
            sizes="144px"
            className="rounded-xl object-cover"
          />

          <button
            type="button"
            aria-label="تغییر آواتار"
            onClick={() => avatarInput.current?.click()}
            className="absolute -bottom-2 -end-2 flex
            size-10 items-center justify-center rounded-full
            border-4 border-surface bg-primary
            text-primary-foreground hover:bg-primary-hover"
          >
            <LuCamera className="size-4" />
          </button>
        </div>

        <div className="flex flex-1 flex-col gap-1">
          <h3 className="text-sm font-bold">شخصی‌سازی پروفایل</h3>

          <p className="text-xs leading-6 text-muted">
            ابعاد پیشنهادی آواتار: ۴۰۰ × ۴۰۰ پیکسل
          </p>

          <p className="text-xs leading-6 text-muted">
            ابعاد پیشنهادی بنر: ۱۹۲۰ × ۶۰۰ پیکسل
          </p>
        </div>

        <button
          type="button"
          onClick={resetImages}
          disabled={!avatarFile && !coverFile}
          className="flex items-center gap-2 text-xs
          text-muted hover:text-primary disabled:opacity-40"
        >
          <LuRotateCcw className="size-4" />
          بازنشانی تصاویر
        </button>
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm text-danger">
          {error}
        </p>
      )}
    </ProfilePanel>
  );
}

export default EditProfileImages;
