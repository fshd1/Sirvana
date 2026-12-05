"use client";

import { useState } from "react";

import { LuCheck, LuListChecks, LuPlus, LuTarget, LuX } from "react-icons/lu";

import ProfilePanel from "../../profile/ProfilePanel";

import { POST_GOALS, POST_LIMITS } from "../../../constants/postForm";

function PostRequirements({ form, updateField }) {
  const [requirement, setRequirement] = useState("");

  const isLimitReached =
    form.requirements.length >= POST_LIMITS.requirementsCount;

  function addRequirement() {
    const value = requirement.trim();

    if (!value || isLimitReached || form.requirements.includes(value)) {
      return;
    }

    updateField("requirements", [...form.requirements, value]);

    setRequirement("");
  }

  function removeRequirement(value) {
    updateField(
      "requirements",
      form.requirements.filter((item) => item !== value),
    );
  }

  function toggleGoal(goal) {
    const isSelected = form.goals.includes(goal);

    updateField(
      "goals",
      isSelected
        ? form.goals.filter((item) => item !== goal)
        : [...form.goals, goal],
    );
  }

  return (
    <div className="flex min-w-0 flex-col gap-5">
      <ProfilePanel title="شرایط همکاری" icon={LuListChecks}>
        <div className="flex flex-col gap-4">
          <label htmlFor="requirement" className="text-sm font-medium">
            افزودن شرط جدید
          </label>

          <div className="flex min-w-0 gap-2">
            <input
              id="requirement"
              type="text"
              value={requirement}
              maxLength={POST_LIMITS.requirement}
              disabled={isLimitReached}
              onChange={(event) => setRequirement(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  addRequirement();
                }
              }}
              placeholder="مثلاً حضور منظم در تمرین‌ها"
              className="h-12 min-w-0 flex-1
              rounded-xl border border-border
              bg-surface-elevated/60 px-3 text-sm
              outline-none focus:border-primary
              disabled:opacity-50"
            />

            <button
              type="button"
              aria-label="افزودن شرط"
              disabled={!requirement.trim() || isLimitReached}
              onClick={addRequirement}
              className="flex size-12 shrink-0
              items-center justify-center rounded-xl
              bg-primary text-primary-foreground
              hover:bg-primary-hover
              disabled:opacity-40"
            >
              <LuPlus className="size-5" />
            </button>
          </div>

          {form.requirements.length > 0 ? (
            <ul className="flex flex-col gap-2">
              {form.requirements.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3
                  rounded-xl border border-border
                  bg-surface-elevated/30 p-3"
                >
                  <LuCheck
                    className="size-4
                  shrink-0 text-success"
                  />

                  <span
                    className="min-w-0 flex-1
                  wrap-break-word text-sm leading-7"
                  >
                    {item}
                  </span>

                  <button
                    type="button"
                    aria-label={`حذف ${item}`}
                    onClick={() => removeRequirement(item)}
                    className="flex size-8 shrink-0
                    items-center justify-center
                    rounded-lg text-muted
                    hover:bg-danger/10 hover:text-danger"
                  >
                    <LuX className="size-4" />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p
              className="rounded-xl border
            border-dashed border-border p-4
            text-center text-xs text-muted"
            >
              هنوز شرطی اضافه نشده است.
            </p>
          )}

          <span className="text-xs text-muted">
            {form.requirements.length.toLocaleString("fa-IR")}
            {" از "}
            {POST_LIMITS.requirementsCount.toLocaleString("fa-IR")}
            {" شرط"}
          </span>
        </div>
      </ProfilePanel>

      <ProfilePanel title="اهداف همکاری" icon={LuTarget}>
        <div className="flex flex-wrap gap-2">
          {POST_GOALS.map((goal) => {
            const isSelected = form.goals.includes(goal);

            return (
              <button
                key={goal}
                type="button"
                aria-pressed={isSelected}
                onClick={() => toggleGoal(goal)}
                className={`flex items-center gap-2
                rounded-xl border px-4 py-3
                text-xs font-medium transition-colors ${
                  isSelected
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-surface-elevated/30 text-muted hover:border-primary/40"
                }`}
              >
                {isSelected && <LuCheck className="size-4" />}

                {goal}
              </button>
            );
          })}
        </div>
      </ProfilePanel>
    </div>
  );
}

export default PostRequirements;
