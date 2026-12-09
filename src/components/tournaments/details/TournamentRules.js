import { LuScrollText, LuCircleCheck, LuInfo } from "react-icons/lu";

import ProfilePanel from "../../profile/ProfilePanel";

function TournamentRules({ rules = [] }) {
  return (
    <ProfilePanel title="قوانین و شرایط مسابقات" icon={LuScrollText}>
      {rules.length > 0 ? (
        <div className="flex flex-col gap-4">
          {rules.map((rule, index) => (
            <div
              key={index}
              className="flex items-start gap-3 rounded-xl border border-border bg-surface-elevated/30 p-4"
            >
              <LuCircleCheck className="mt-1 size-5 shrink-0 text-success" />

              <p className="text-sm leading-7">{rule}</p>
            </div>
          ))}

          <div className="flex items-start gap-3 rounded-xl border border-warning/20 bg-warning/5 p-4">
            <LuInfo className="mt-1 size-5 shrink-0 text-warning" />

            <p className="text-xs leading-7 text-muted">
              مطالعه و پذیرش قوانین برای ثبت‌نام در تورنمنت الزامی است.
            </p>
          </div>
        </div>
      ) : (
        <p className="py-6 text-center text-sm text-muted">
          قوانین مسابقات هنوز منتشر نشده است.
        </p>
      )}
    </ProfilePanel>
  );
}

export default TournamentRules;
