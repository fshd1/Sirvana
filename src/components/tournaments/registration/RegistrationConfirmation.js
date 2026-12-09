import {
  LuClipboardCheck,
  LuScrollText,
  LuShield,
  LuInfo,
} from "react-icons/lu";

import ProfilePanel from "../../profile/ProfilePanel";

function RegistrationConfirmation({
  team,
  tournament,
  rules,
  acceptedRules,
  onAcceptRules,
}) {
  return (
    <ProfilePanel title="تأیید نهایی ثبت‌نام" icon={LuClipboardCheck}>
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-4 rounded-xl border border-border bg-surface-elevated/40 p-4">
          <LuShield className="size-9 shrink-0 text-primary" />

          <div className="flex min-w-0 flex-col gap-2">
            <span className="text-sm font-bold">{team.name}</span>

            <span className="text-xs leading-6 text-muted">
              ثبت‌نام در {tournament.title}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <LuScrollText className="size-5 text-primary" />

            <h3 className="text-sm font-bold">قوانین مسابقات</h3>
          </div>

          {rules.length > 0 ? (
            <ol className="flex max-h-72 list-decimal flex-col gap-3 overflow-y-auto rounded-xl border border-border bg-surface-elevated/30 p-5 ps-9">
              {rules.map((rule, index) => (
                <li key={index} className="text-xs leading-7 text-muted">
                  {rule}
                </li>
              ))}
            </ol>
          ) : (
            <p className="rounded-xl bg-warning/5 p-4 text-sm text-warning">
              قوانین مسابقات هنوز منتشر نشده‌اند.
            </p>
          )}
        </div>

        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border p-4">
          <input
            type="checkbox"
            checked={acceptedRules}
            disabled={rules.length === 0}
            onChange={(event) => onAcceptRules(event.target.checked)}
            className="mt-1 size-5 shrink-0 accent-primary"
          />

          <span className="text-sm leading-8">
            قوانین و شرایط مسابقات را مطالعه کرده‌ام و مسئولیت ثبت‌نام تیم و
            بازیکنان آن را می‌پذیرم.
          </span>
        </label>

        <div className="flex items-start gap-3 rounded-xl bg-warning/5 p-4">
          <LuInfo className="mt-1 size-5 shrink-0 text-warning" />

          <p className="text-xs leading-7 text-muted">
            ارسال درخواست ثبت‌نام به معنی تأیید قطعی حضور تیم در مسابقات نیست.
            درخواست باید توسط برگزارکننده بررسی شود.
          </p>
        </div>
      </div>
    </ProfilePanel>
  );
}

export default RegistrationConfirmation;
