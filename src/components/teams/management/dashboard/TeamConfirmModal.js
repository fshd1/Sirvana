"use client";

import { useEffect, useRef } from "react";

import { LuTriangleAlert } from "react-icons/lu";

import Button from "../../../ui/Button";

function TeamConfirmModal({
  title,
  description,
  confirmLabel = "تأیید",
  variant = "danger",
  onConfirm,
  onClose,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    dialog.showModal();

    return () => {
      if (dialog.open) {
        dialog.close();
      }
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="team-confirm-title"
      aria-describedby="team-confirm-description"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-border bg-surface p-0 text-foreground backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    >
      <div className="flex flex-col gap-5 p-6">
        <div className="flex size-14 items-center justify-center rounded-2xl bg-warning/10 text-warning">
          <LuTriangleAlert className="size-7" />
        </div>

        <h2 id="team-confirm-title" className="text-lg font-bold">
          {title}
        </h2>

        <p
          id="team-confirm-description"
          className="text-sm leading-8 text-muted"
        >
          {description}
        </p>

        <div className="grid grid-cols-2 gap-3">
          <Button type="button" variant="outline" onClick={onClose}>
            انصراف
          </Button>

          <Button type="button" variant={variant} onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </dialog>
  );
}

export default TeamConfirmModal;
