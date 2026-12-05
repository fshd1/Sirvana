import { LuChevronDown } from "react-icons/lu";

function ProfileSelect({
  id,
  label,
  value,
  options,
  onChange,
  placeholder = "انتخاب کنید",
  required = false,
}) {
  return (
    <div className="flex w-full min-w-0 flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>

      <div className="relative">
        <select
          id={id}
          name={id}
          value={value}
          onChange={onChange}
          required={required}
          className="h-12 w-full appearance-none
          rounded-xl border border-border
          bg-surface-elevated/60 ps-3 pe-10
          text-sm text-foreground outline-none
          transition-colors focus:border-primary
          focus-visible:outline-none"
        >
          <option value="">{placeholder}</option>

          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              className="bg-surface text-foreground"
            >
              {option.label}
            </option>
          ))}
        </select>

        <LuChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute end-3
          top-1/2 size-4 -translate-y-1/2 text-muted"
        />
      </div>
    </div>
  );
}

export default ProfileSelect;
