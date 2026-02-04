import clsx from "clsx";

type AnimatedTopGradientProps = {
  children: React.ReactNode;
  className?: string;
  height?: number;
  width?: number;
};

function AnimatedTopGradient({
  children,
  className,
  height = 120,
  width = 360,
}: AnimatedTopGradientProps) {
  return (
    <div className={clsx("relative overflow-hidden", className)}>
      <div
        className="
          pointer-events-none absolute
          -top-14 -left-20
          bg-[radial-gradient(circle_at_top_left,rgba(52,211,153,0.45),rgba(52,211,153,0.25),transparent_70%)]
          animate-[gradient-drift_8s_ease-in-out_infinite]
          blur-2xl
        "
        style={{
          width: width,
          height: height,
        }}
      />

      <div className="relative">{children}</div>
    </div>
  );
}

export default AnimatedTopGradient;