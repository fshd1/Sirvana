import { LuGitFork, LuCalendarClock } from "react-icons/lu";

import ProfilePanel from "../../profile/ProfilePanel";

function TournamentBracket() {
  return (
    <ProfilePanel title="جدول مسابقات" icon={LuGitFork}>
      <div className="flex min-h-72 flex-col items-center justify-center gap-5 text-center">
        <div className="flex size-20 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <LuGitFork className="size-10" />
        </div>

        <h3 className="text-base font-bold">
          جدول مسابقات هنوز منتشر نشده است
        </h3>

        <p className="max-w-sm text-sm leading-8 text-muted">
          پس از پایان ثبت‌نام و انجام قرعه‌کشی، جدول مسابقات و زمان برگزاری هر
          بازی در این قسمت نمایش داده خواهد شد.
        </p>

        <span className="flex items-center gap-2 rounded-lg bg-surface-elevated px-4 py-3 text-xs text-muted">
          <LuCalendarClock className="size-4" />
          در انتظار انتشار جدول
        </span>
      </div>
    </ProfilePanel>
  );
}

export default TournamentBracket;
