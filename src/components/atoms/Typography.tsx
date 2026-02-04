import { ReactNode, ElementType } from "react";
import clsx from "clsx";

type Size = "xl" | "lg" | "md" | "sm";
type Weight = "regular" | "medium";
type Color = "primary" | "secondary" | "tertiary" | "success";

type Props = {
  as?: ElementType;
  size?: Size;
  weight?: Weight;
  color?: Color;
  className?: string;
  children: ReactNode;
};

const sizeMap: Record<Size, string> = {
  xl: "text-xl",
  lg: "text-lg",
  md: "text-md",
  sm: "text-sm",
};

const weightMap: Record<Weight, string> = {
  regular: "font-regular",
  medium: "font-medium",
};

const colorMap: Record<Color, string> = {
  primary: "text-text-primary",
  secondary: "text-text-secondary",
  tertiary: "text-text-tertiary",
  success: "text-text-success",
};

function Typography({
  as: Component = "span",
  size = "md",
  weight = "regular",
  color = "primary",
  className,
  children,
}: Props) {
  return (
    <Component
      className={clsx(
        "font-sans",
        sizeMap[size],
        weightMap[weight],
        colorMap[color],
        className
      )}
    >
      {children}
    </Component>
  );
}


export default Typography;