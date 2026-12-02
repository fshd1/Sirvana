function PlayerProfileCard({ title, icon: Icon, children, className = "" }) {
  return (
    <section
      className={`flex min-w-0 flex-col gap-5 rounded-2xl
      border border-border bg-surface p-4 sm:p-5 ${className}`}
    >
      <div className="flex items-center gap-3 border-b border-border pb-4">
        {Icon && (
          <Icon className="size-5 shrink-0 text-primary" aria-hidden="true" />
        )}

        <h2 className="text-base font-bold md:text-lg">{title}</h2>
      </div>

      {children}
    </section>
  );
}

export default PlayerProfileCard;
