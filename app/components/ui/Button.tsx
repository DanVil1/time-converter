import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "../../lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "danger";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-white text-neutral-900 hover:bg-neutral-200 active:bg-neutral-300",
  secondary:
    "bg-neutral-800 border border-neutral-700 text-white hover:bg-neutral-700 active:bg-neutral-600",
  ghost:
    "text-neutral-400 hover:text-white hover:bg-neutral-800 active:bg-neutral-700",
  danger:
    "text-rose-400 hover:bg-rose-500/10 active:bg-rose-500/20",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "secondary", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-neutral-600 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
          variantStyles[variant],
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };
