import { LuRotateCcw, LuSearchX } from "react-icons/lu";

function PlayersEmptyState({ onReset }) {
  return (
    <div className="flex min-h-80 flex-col items-center justify-center gap-4 rounded-2xl border border-border bg-surface p-6 text-center">
      <div className="flex size-20 items-center justify-center rounded-2xl bg-primary/10">
        <LuSearchX className="size-10 text-primary" aria-hidden="true" />
      </div>

      <h2 className="text-xl font-bold">بازیکنی پیدا نشد</h2>

      <p className="max-w-sm text-sm leading-7 text-muted">
        بازیکنی مطابق فیلترهای انتخابی شما وجود ندارد. فیلترها را تغییر دهید و
        دوباره تلاش کنید.
      </p>

      <button
        type="button"
        onClick={onReset}
        className="flex h-11 items-center justify-center gap-2 rounded-xl border border-primary px-5 text-sm font-medium text-primary transition-colors hover:bg-primary/10"
      >
        <LuRotateCcw className="size-4" />
        پاک کردن فیلترها
      </button>
    </div>
  );
}

export default PlayersEmptyState;
