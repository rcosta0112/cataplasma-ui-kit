import type { ComponentProps, ReactNode } from "react";
import { cx } from "../lib/cx";

type GridProps = Omit<ComponentProps<"div">, "children"> & {
  children: ReactNode;
  cols?: 1 | 2 | 3;
  /** Gap token — matches the spacing scale used throughout the ported components. */
  gap?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
};

const COLS = { 1: "grid-cols-1", 2: "grid-cols-2", 3: "grid-cols-3" } as const;
const GAP = {
  xs: "gap-xs",
  sm: "gap-sm",
  md: "gap-md",
  lg: "gap-lg",
  xl: "gap-xl",
  "2xl": "gap-2xl",
} as const;

/** Net-new layout primitive — no literal precedent in the source (grids used ad-hoc classes, e.g. ProjectMedia). */
export function Grid({ children, cols = 2, gap = "md", className, ...props }: GridProps) {
  return (
    <div className={cx("grid", COLS[cols], GAP[gap], className)} {...props}>
      {children}
    </div>
  );
}
