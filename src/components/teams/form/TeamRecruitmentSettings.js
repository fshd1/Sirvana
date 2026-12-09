import { LuUsers, LuInfo } from "react-icons/lu";

import ProfilePanel from "../../profile/ProfilePanel";

function TeamRecruitmentSettings({ value, onChange }) {
  return (
    <ProfilePanel title="تنظیمات جذب بازیکن" icon={LuUsers}>
      <div className="flex flex-col gap-5">
        <div className="flex items-center justify-between gap-4 rounded-xl border border-border bg-surface-elevated/30 p-4">
          <div className="flex min-w-0 flex-col gap-2">
            <h3 id="team-recruitment-label" className="text-sm font-bold">
              در حال جذب بازیکن
            </h3>

            <p className="text-xs leading-7 text-muted">
              امکان ارسال درخواست عضویت توسط بازیکنان
            </p>
          </div>

          <button
            type="button"
            role="switch"
            dir="ltr"
            aria-checked={value}
            aria-labelledby="team-recruitment-label"
            onClick={() => onChange(!value)}
            className={`relative h-7 w-13 shrink-0 rounded-full transition-colors ${
              value ? "bg-success" : "bg-muted/40"
            }`}
          >
            <span
              className={`absolute left-1 top-1 size-5 rounded-full bg-white shadow-sm transition-transform ${
                value ? "translate-x-6" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        <div
          className={`rounded-xl border p-3 text-xs leading-7 ${
            value
              ? "border-success/20 bg-success/5 text-success"
              : "border-border bg-surface-elevated/30 text-muted"
          }`}
        >
          {value
            ? "تیم شما به‌عنوان تیم در حال جذب بازیکن نمایش داده خواهد شد."
            : "ارسال درخواست عضویت برای تیم شما غیرفعال خواهد بود."}
        </div>

        <div className="flex items-start gap-3">
          <LuInfo className="mt-1 size-4 shrink-0 text-muted" />

          <p className="text-xs leading-7 text-muted">
            پس از ساخت تیم می‌توانید برای جایگاه‌های خالی آگهی جذب بازیکن (LFP)
            ثبت کنید.
          </p>
        </div>
      </div>
    </ProfilePanel>
  );
}

export default TeamRecruitmentSettings;
