import { LuInfo } from "react-icons/lu";

import Input from "../../ui/Input";
import ProfilePanel from "../../profile/ProfilePanel";

import { TOURNAMENT_LIMITS } from "../../../constants/tournamentForm";

function TournamentBasicInformation({ values, errors, onChange }) {
  return (
    <ProfilePanel title="اطلاعات اولیه" icon={LuInfo}>
      <div className="flex flex-col gap-6">
        <Input
          id="tournament-title"
          label="نام تورنمنت"
          placeholder="مثلاً Sirvana Championship"
          value={values.title}
          maxLength={TOURNAMENT_LIMITS.title}
          error={errors.title}
          onChange={(event) => onChange("title", event.target.value)}
        />

        <div className="flex flex-col gap-3">
          <label
            htmlFor="tournament-description"
            className="text-sm font-medium"
          >
            توضیحات کوتاه
          </label>

          <textarea
            id="tournament-description"
            rows={3}
            value={values.description}
            maxLength={TOURNAMENT_LIMITS.description}
            onChange={(event) => onChange("description", event.target.value)}
            placeholder="معرفی کوتاه برای نمایش در کارت تورنمنت..."
            className="w-full resize-y rounded-xl border border-border bg-surface-elevated p-4 text-sm leading-7 outline-none focus:border-primary"
          />

          <span className="text-end text-xs text-muted">
            {values.description.length} / {TOURNAMENT_LIMITS.description}
          </span>

          {errors.description && (
            <p className="text-xs text-danger">{errors.description}</p>
          )}
        </div>

        <div className="flex flex-col gap-3">
          <label
            htmlFor="tournament-full-description"
            className="text-sm font-medium"
          >
            معرفی کامل مسابقات
          </label>

          <textarea
            id="tournament-full-description"
            rows={7}
            value={values.fullDescription}
            maxLength={TOURNAMENT_LIMITS.fullDescription}
            onChange={(event) =>
              onChange("fullDescription", event.target.value)
            }
            placeholder="هدف مسابقات، شرایط کلی و اطلاعات تکمیلی..."
            className="w-full resize-y rounded-xl border border-border bg-surface-elevated p-4 text-sm leading-8 outline-none focus:border-primary"
          />

          <span className="text-end text-xs text-muted">
            {values.fullDescription.length} /{" "}
            {TOURNAMENT_LIMITS.fullDescription}
          </span>

          {errors.fullDescription && (
            <p className="text-xs text-danger">{errors.fullDescription}</p>
          )}
        </div>
      </div>
    </ProfilePanel>
  );
}

export default TournamentBasicInformation;
