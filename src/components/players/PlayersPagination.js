import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

function PlayersPagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label="صفحه‌بندی بازیکنان"
      className="flex flex-wrap items-center justify-center gap-2 py-4"
    >
      <button
        type="button"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        aria-label="صفحه قبلی"
        className="flex size-10 items-center justify-center rounded-xl border border-border bg-surface transition-colors hover:border-primary disabled:opacity-40"
      >
        <LuChevronRight className="size-5" />
      </button>

      {Array.from({ length: totalPages }, (_, index) => index + 1).map(
        (page) => (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            aria-label={`صفحه ${page}`}
            aria-current={currentPage === page ? "page" : undefined}
            className={`flex size-10 items-center justify-center rounded-xl border text-sm font-medium transition-colors ${
              currentPage === page
                ? "border-primary bg-primary text-white"
                : "border-border bg-surface text-muted hover:border-primary"
            }`}
          >
            {page.toLocaleString("fa-IR")}
          </button>
        ),
      )}

      <button
        type="button"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        aria-label="صفحه بعدی"
        className="flex size-10 items-center justify-center rounded-xl border border-border bg-surface transition-colors hover:border-primary disabled:opacity-40"
      >
        <LuChevronLeft className="size-5" />
      </button>
    </nav>
  );
}

export default PlayersPagination;
