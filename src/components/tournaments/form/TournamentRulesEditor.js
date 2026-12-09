"use client";

import { useState } from "react";

import { LuScrollText, LuPlus, LuTrash2 } from "react-icons/lu";

import ProfilePanel from "../../profile/ProfilePanel";

import { TOURNAMENT_LIMITS } from "../../../constants/tournamentForm";

function TournamentRulesEditor({ rules, error, onChange }) {
  const [draft, setDraft] = useState("");

  function handleAddRule() {
    const rule = draft.trim();

    if (
      !rule ||
      rules.includes(rule) ||
      rules.length >= TOURNAMENT_LIMITS.rulesCount
    ) {
      return;
    }

    onChange([...rules, rule]);
    setDraft("");
  }

  function handleRemoveRule(index) {
    onChange(rules.filter((_, ruleIndex) => ruleIndex !== index));
  }

  return (
    <ProfilePanel title="قوانین مسابقات" icon={LuScrollText}>
      <div className="flex flex-col gap-5">
        <p className="text-xs leading-7 text-muted">
          تیم‌ها هنگام ثبت‌نام باید تمام قوانین تعیین‌شده توسط برگزارکننده را
          تأیید کنند.
        </p>

        {rules.map((rule, index) => (
          <div
            key={rule}
            className="flex items-start gap-3 rounded-xl border border-border p-4"
          >
            <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-xs font-bold text-primary">
              {(index + 1).toLocaleString("fa-IR")}
            </span>

            <p className="min-w-0 flex-1 text-sm leading-7 wrap-break-word">
              {rule}
            </p>

            <button
              type="button"
              aria-label="حذف قانون"
              onClick={() => handleRemoveRule(index)}
              className="shrink-0 rounded-lg p-2 text-danger hover:bg-danger/10"
            >
              <LuTrash2 className="size-4" />
            </button>
          </div>
        ))}

        <textarea
          rows={3}
          aria-label="قانون جدید"
          value={draft}
          maxLength={TOURNAMENT_LIMITS.rule}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="مثلاً هر تیم باید پنج بازیکن اصلی داشته باشد."
          className="w-full resize-y rounded-xl border border-border bg-surface-elevated p-4 text-sm leading-7 outline-none focus:border-primary"
        />

        <button
          type="button"
          disabled={
            !draft.trim() ||
            rules.includes(draft.trim()) ||
            rules.length >= TOURNAMENT_LIMITS.rulesCount
          }
          onClick={handleAddRule}
          className="flex items-center justify-center gap-2 rounded-xl border border-primary/30 p-3 text-sm font-bold text-primary hover:bg-primary/5 disabled:opacity-40"
        >
          <LuPlus className="size-5" />
          افزودن قانون
        </button>

        <span className="text-xs text-muted">
          {rules.length.toLocaleString("fa-IR")}
          {" از "}
          {TOURNAMENT_LIMITS.rulesCount.toLocaleString("fa-IR")}
          {" قانون"}
        </span>

        {error && (
          <p role="alert" className="text-xs text-danger">
            {error}
          </p>
        )}
      </div>
    </ProfilePanel>
  );
}

export default TournamentRulesEditor;
