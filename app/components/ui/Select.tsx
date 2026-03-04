import { forwardRef, SelectHTMLAttributes } from "react";
import { cn } from "../../lib/utils";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  options: { label: string; value: string; group?: string }[];
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, options, ...props }, ref) => {
    // Group options by group field
    const groups = options.reduce(
      (acc, opt) => {
        const g = opt.group || "Other";
        if (!acc[g]) acc[g] = [];
        acc[g].push(opt);
        return acc;
      },
      {} as Record<string, typeof options>
    );

    const hasGroups = Object.keys(groups).length > 1 || !groups["Other"];

    return (
      <select
        ref={ref}
        className={cn(
          "w-full appearance-none rounded-lg border border-neutral-800 bg-neutral-950 px-3 py-2.5 text-sm text-white transition-colors duration-150 focus:outline-none focus:ring-1 focus:ring-neutral-600 hover:border-neutral-700 cursor-pointer",
          className
        )}
        {...props}
      >
        {hasGroups
          ? Object.entries(groups).map(([group, opts]) => (
              <optgroup key={group} label={group}>
                {opts.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </optgroup>
            ))
          : options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
      </select>
    );
  }
);

Select.displayName = "Select";

export { Select };
