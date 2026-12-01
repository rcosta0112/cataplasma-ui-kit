import type { ComponentProps, ReactNode } from "react";
import { cx } from "../lib/cx";

type SectionProps = Omit<ComponentProps<"section">, "children"> & {
  children: ReactNode;
  /** Vertical padding token. Matches the spacing scale used throughout the ported components. */
  py?: "xl" | "2xl" | "3xl";
};

// Literal class strings (not interpolated) so Tailwind's content scanner can see them.
const PY = { xl: "py-xl", "2xl": "py-2xl", "3xl": "py-3xl" } as const;

/** Net-new layout primitive — no literal precedent in the source (sections used ad-hoc classes). */
export function Section({ children, py = "2xl", className, ...props }: SectionProps) {
  return (
    <section className={cx(PY[py], className)} {...props}>
      {children}
    </section>
  );
}
