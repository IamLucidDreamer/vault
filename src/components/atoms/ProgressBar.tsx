import { ReactNode } from "react";
import clsx from "clsx";

interface ProgressBarProps {
  children: ReactNode;
  className?: string;
}

export function ProgressBar({ children, className }: ProgressBarProps) {
  return (
    <div
      className={clsx(
        "w-full h-1.5 rounded-full bg-divider-default overflow-hidden",
        className
      )}
    >
      {children}
    </div>
  );
}

interface ProgressSegmentProps {
  value: number;
  className?: string;
}

export function ProgressSegment({
  value,
  className,
}: ProgressSegmentProps) {
  return (
    <div
      className={clsx(
        "h-full bg-brand-primary",
        className
      )}
      style={{ width: `${value}%` }}
    />
  );
}
