import clsx from "clsx";

type Orientation = "horizontal" | "vertical";

interface DividerProps {
  orientation?: Orientation;
  className?: string;
}

function Divider({
  orientation = "horizontal",
  className,
}: DividerProps) {
  return (
    <div
      role="separator"
      className={clsx(
        "shrink-0",
        orientation === "horizontal"
          ? "w-full h-px"
          : "h-auto w-px self-stretch",
        className
      )}
      style={{ backgroundColor: "var(--color-divider-default)" }}
    />
  );
}

export default Divider;