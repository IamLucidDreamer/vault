import { ButtonHTMLAttributes, ReactNode } from "react";
import clsx from "clsx";

type Variant = "primary" | "secondary" | "outline" | "text" | "danger" | "icon";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  children?: ReactNode;
}

const variantClasses: Record<Variant, string> = {
  primary: "bg-brand-primary text-white hover:opacity-90 active:opacity-100",
  secondary: "bg-brand-teal text-white hover:opacity-90 active:opacity-100",
  outline: "border border-border-subtle bg-surface-primary text-text-primary hover:bg-surface-subtle",
  text: "bg-transparent text-text-primary hover:bg-surface-subtle",
  danger: "bg-red-600 text-white hover:bg-red-700 active:bg-red-800",
  icon: "bg-transparent text-text-primary hover:bg-surface-subtle border-none shadow-none",
};

const sizeClasses: Record<Size, string> = {
  sm: "h-8 px-3 text-sm gap-1.5 rounded-full",
  md: "h-10 px-4 text-md gap-2 rounded-full",
  lg: "h-12 px-6 text-lg gap-2.5 rounded-full w-auto min-w-[120px]",
};

function Button({
  variant = "primary",
  size = "md",
  icon,
  children,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center font-sans font-medium transition-all duration-200 hover:cursor-pointer",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        "focus:outline-none",
        variantClasses[variant],
        variant === 'icon' ? "p-1 shrink-0 aspect-square" : sizeClasses[size],
        className
      )}
      {...props}
    >
      {icon}
      {children}
    </button>
  );
}

export default Button;