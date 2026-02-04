import { ButtonHTMLAttributes, ReactNode } from "react";
import clsx from "clsx";

type Variant = "default" | "selected" | "outline";
type Size = "sm" | "md" | "lg";

interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  children: ReactNode;
}

const sizeClasses: Record<Size, string> = {
  sm: "px-2.5 py-0.5 gap-1.5 text-sm rounded-full",
  md: "px-3 py-1.5 gap-2 text-md rounded-full",
  lg: "px-4 py-2 gap-2.5 text-lg rounded-full",
};

const variantClasses: Record<Variant, string> = {
  default: `
    bg-surface-primary
    text-text-secondary
    border
    border-border-subtle
    hover:bg-surface-subtle
  `,
  selected: `
    bg-[#EDEDED]
    text-text-primary
    border
    border-text-primary
  `,
  outline: `
    bg-transparent
    text-text-primary
    border
    border-border-subtle
    hover:bg-surface-subtle
  `,
};

function Chip({
  variant = "default",
  size = "md",
  icon,
  children,
  className,
  disabled,
  ...props
}: ChipProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={clsx(
        "inline-flex items-center justify-center font-sans transition-all duration-200 hover:cursor-pointer",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        "focus:outline-none",
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {icon && <span className="flex-shrink-0 flex items-center">{icon}</span>}
      <span>{children}</span>
    </button>
  );
}

export default Chip;