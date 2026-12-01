import type { ComponentProps, ReactNode } from "react";
import { cx } from "../lib/cx";

type StackProps = Omit<ComponentProps<"div">, "children"> & {
  children: ReactNode;
  /** Gap token — matches the spacing scale used throughout the ported components. */
  gap?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
  direction?: "column" | "row";
};

const GAP = {
  xs: "gap-xs",
  sm: "gap-sm",
  md: "gap-md",
  lg: "gap-lg",
  xl: "gap-xl",
  "2xl": "gap-2xl",
} as const;

/** Net-new layout primitive — no literal precedent in the source (flex stacks used ad-hoc classes). */
export function Stack({ children, gap = "md", direction = "column", className, ...props }: StackProps) {
  return (
    <div
      className={cx("flex", direction === "column" ? "flex-col" : "flex-row", GAP[gap], className)}
      {...props}
    >
      {children}
    </div>
  );
}
