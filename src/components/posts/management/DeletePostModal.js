"use client";

import { useEffect, useRef } from "react";

import { LuTrash2, LuTriangleAlert, LuX } from "react-icons/lu";

import Button from "../../ui/Button";

function DeletePostModal({ post, onClose, onConfirm }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (!dialog.open) {
      dialog.showModal();
    }

    return () => {
      if (dialog.open) {
        dialog.close();
      }
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="delete-post-title"
      aria-describedby="delete-post-description"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 m-auto
      w-[calc(100%-2rem)] max-w-md
      rounded-2xl border border-border
      bg-surface p-0 text-foreground
      shadow-2xl backdrop:bg-black/60
      backdrop:backdrop-blur-sm"
    >
      <div className="flex flex-col gap-5 p-5 sm:p-6">
        <div className="flex items-start justify-between">
          <div
            className="flex size-14
          items-center justify-center rounded-2xl
          bg-danger/10 text-danger"
          >
            <LuTriangleAlert className="size-7" />
          </div>

          <button
            type="button"
            aria-label="بستن پنجره"
            onClick={onClose}
            className="flex size-9 items-center
            justify-center rounded-xl text-muted
            hover:bg-surface-elevated"
          >
            <LuX className="size-5" />
          </button>
        </div>

        <div className="flex flex-col gap-3">
          <h2 id="delete-post-title" className="text-lg font-bold">
            حذف آگهی
          </h2>

          <p
            id="delete-post-description"
            className="text-sm leading-8 text-muted"
          >
            آیا از حذف آگهی زیر مطمئن هستید؟ در نسخه نهایی این عملیات قابل
            بازگشت نخواهد بود.
          </p>

          <div
            className="wrap-break-word rounded-xl
          border border-border bg-surface-elevated
          p-4 text-sm font-medium leading-7"
          >
            {post.title}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Button type="button" variant="outline" onClick={onClose}>
            انصراف
          </Button>

          <Button
            type="button"
            variant="danger"
            onClick={() => onConfirm(post.id)}
          >
            <LuTrash2 className="size-4" />
            حذف آگهی
          </Button>
        </div>
      </div>
    </dialog>
  );
}

export default DeletePostModal;
