function Input({
  label,
  id,
  icon: Icon,
  endAdornment,
  error,
  className = "",
  ...props
}) {
  return (
    <div className="flex w-full min-w-0 flex-col gap-2">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-foreground">
          {label}
        </label>
      )}

      <div
        className={`flex h-12 items-center gap-3
        rounded-xl border bg-surface-elevated/60 px-3
        transition-colors focus-within:border-primary
        ${error ? "border-danger" : "border-border"}`}
      >
        {Icon && (
          <Icon className="size-5 shrink-0 text-muted" aria-hidden="true" />
        )}

        <input
          {...props}
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`w-full min-w-0 flex-1 bg-transparent text-base md:text-sm
          text-foreground placeholder:text-muted
          outline-none focus-visible:outline-none
          ${className}`}
        />

        {endAdornment}
      </div>

      {error && (
        <p id={`${id}-error`} className="text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export default Input;
