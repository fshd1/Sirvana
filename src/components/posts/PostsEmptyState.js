import { LuSearchX } from "react-icons/lu";

import Button from "../ui/Button";

function PostsEmptyState({ onReset }) {
  return (
    <div
      className="flex min-h-80 flex-col
    items-center justify-center gap-4 rounded-2xl
    border border-dashed border-border
    bg-surface p-6 text-center"
    >
      <div
        className="flex size-20 items-center
      justify-center rounded-full bg-surface-elevated
      text-muted"
      >
        <LuSearchX className="size-9" />
      </div>

      <h3 className="text-lg font-bold">آگهی مورد نظر پیدا نشد</h3>

      <p
        className="max-w-sm text-sm
      leading-7 text-muted"
      >
        عبارت جستجو یا فیلترهای انتخاب‌شده را تغییر دهید و دوباره تلاش کنید.
      </p>

      <Button type="button" variant="outline" onClick={onReset}>
        پاک کردن فیلترها
      </Button>
    </div>
  );
}

export default PostsEmptyState;
