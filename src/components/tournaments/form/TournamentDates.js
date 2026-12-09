import { LuCalendarDays, LuInfo } from "react-icons/lu";

import ProfilePanel from "../../profile/ProfilePanel";
import Input from "../../ui/Input";

function TournamentDates({ values, errors, onChange }) {
  return (
    <ProfilePanel title="زمان‌بندی مسابقات" icon={LuCalendarDays}>
      <div className="flex flex-col gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Input
            id="registration-deadline"
            label="مهلت ثبت‌نام"
            type="datetime-local"
            dir="ltr"
            value={values.registrationDeadline}
            error={errors.registrationDeadline}
            onChange={(event) =>
              onChange("registrationDeadline", event.target.value)
            }
          />

          <Input
            id="tournament-start-date"
            label="تاریخ شروع مسابقات"
            type="datetime-local"
            dir="ltr"
            value={values.startDate}
            error={errors.startDate}
            onChange={(event) => onChange("startDate", event.target.value)}
          />
        </div>

        <div className="flex items-start gap-3 rounded-xl border border-info/20 bg-info/5 p-4">
          <LuInfo className="mt-1 size-5 shrink-0 text-info" />

          <p className="text-xs leading-7 text-muted">
            تاریخ‌ها را بر اساس ساعت رسمی ایران وارد کنید. مهلت ثبت‌نام باید قبل
            از شروع مسابقات باشد.
          </p>
        </div>
      </div>
    </ProfilePanel>
  );
}

export default TournamentDates;
