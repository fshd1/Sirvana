function ProfilePanel({ title, icon: Icon, children, className = "" }) {
  return (
    <section
      className={`min-w-0 overflow-hidden rounded-2xl border border-border bg-surface ${className}`}
    >
      <div className="flex items-center gap-3 border-b border-border bg-surface-elevated/30 px-4 py-4 sm:px-5">
        {Icon && (
          <Icon className="size-5 shrink-0 text-muted" aria-hidden="true" />
        )}

        <h2 className="text-sm font-bold md:text-base">{title}</h2>
      </div>

      <div className="p-4 sm:p-5">{children}</div>
    </section>
  );
}

export default ProfilePanel;
