"use client";

import { useEffect, useRef, useState } from "react";

import { LuImagePlus, LuUpload, LuTrash2, LuImage } from "react-icons/lu";

import ProfilePanel from "../../profile/ProfilePanel";

import {
  TOURNAMENT_LIMITS,
  TOURNAMENT_IMAGE_TYPES,
} from "../../../constants/tournamentForm";

function TournamentFormImage({ initialImage = null, onChange }) {
  const inputRef = useRef(null);
  const objectUrlRef = useRef(null);

  const [preview, setPreview] = useState(
    typeof initialImage === "string" ? initialImage : null,
  );

  const [error, setError] = useState("");

  useEffect(() => {
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
    };
  }, []);

  function clearObjectUrl() {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }
  }

  function handleImageChange(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    event.target.value = "";

    if (!TOURNAMENT_IMAGE_TYPES.includes(file.type)) {
      setError("فرمت تصویر باید JPG، PNG یا WebP باشد.");
      return;
    }

    if (file.size > TOURNAMENT_LIMITS.imageSize) {
      setError("حجم تصویر نباید بیشتر از ۵ مگابایت باشد.");
      return;
    }

    clearObjectUrl();

    const url = URL.createObjectURL(file);

    objectUrlRef.current = url;

    setPreview(url);
    setError("");
    onChange(file);
  }

  function handleRemove() {
    clearObjectUrl();

    setPreview(null);
    setError("");
    onChange(null);

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  return (
    <ProfilePanel title="تصویر تورنمنت" icon={LuImage}>
      <div className="flex flex-col gap-4">
        <div
          className="relative flex aspect-16/6 min-h-40 items-center justify-center overflow-hidden rounded-2xl border border-dashed border-border bg-surface-elevated"
          style={
            preview
              ? {
                  backgroundImage: `url("${preview}")`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }
              : undefined
          }
        >
          {!preview && (
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="flex flex-col items-center gap-3 p-4 text-muted hover:text-primary"
            >
              <LuImagePlus className="size-10" />

              <span className="text-sm font-bold">انتخاب بنر تورنمنت</span>

              <span className="text-xs">JPG, PNG, WebP</span>
            </button>
          )}
        </div>

        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleImageChange}
          className="hidden"
        />

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex items-center gap-2 rounded-xl border border-border px-4 py-3 text-xs font-medium hover:border-primary"
          >
            <LuUpload className="size-4" />

            {preview ? "تغییر تصویر" : "آپلود تصویر"}
          </button>

          {preview && (
            <button
              type="button"
              onClick={handleRemove}
              className="flex items-center gap-2 rounded-xl border border-danger/20 px-4 py-3 text-xs text-danger"
            >
              <LuTrash2 className="size-4" />
              حذف تصویر
            </button>
          )}
        </div>

        <p className="text-xs leading-7 text-muted">
          ابعاد پیشنهادی ۱۹۲۰ در ۷۲۰ پیکسل و حداکثر حجم ۵ مگابایت است.
        </p>

        {error && (
          <p role="alert" className="text-xs text-danger">
            {error}
          </p>
        )}
      </div>
    </ProfilePanel>
  );
}

export default TournamentFormImage;
