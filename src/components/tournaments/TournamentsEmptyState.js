import { LuTrophy } from "react-icons/lu";

import Button from "../ui/Button";

function TournamentsEmptyState({ onReset }) {
  return (
    <div className="flex min-h-80 flex-col items-center justify-center gap-5 rounded-2xl border border-dashed border-border bg-surface p-6 text-center">
      <div className="flex size-20 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <LuTrophy className="size-10" />
      </div>

      <h2 className="text-lg font-bold">تورنمنتی یافت نشد</h2>

      <p className="max-w-md text-sm leading-8 text-muted">
        در حال حاضر تورنمنتی مطابق جستجو و فیلترهای انتخاب‌شده وجود ندارد.
      </p>

      <Button variant="outline" onClick={onReset}>
        پاک کردن فیلترها
      </Button>
    </div>
  );
}

export default TournamentsEmptyState;
