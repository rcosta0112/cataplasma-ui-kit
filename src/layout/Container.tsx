import type { ComponentProps, ReactNode } from "react";
import { cx } from "../lib/cx";

type ContainerProps = Omit<ComponentProps<"div">, "children"> & {
  children: ReactNode;
  /** `content` mirrors the ~940–960px content column from design-system.md; `measure` is 59ch,
   * the project body copy's max line length (see ProjectCard). */
  measure?: "content" | "measure";
};

const MAX_WIDTH = { content: "max-w-240", measure: "max-w-[59ch]" } as const;

/** Net-new layout primitive — no literal precedent in the source (widths were set per-component). */
export function Container({ children, measure = "content", className, ...props }: ContainerProps) {
  return (
    <div className={cx(MAX_WIDTH[measure], "mx-auto", className)} {...props}>
      {children}
    </div>
  );
}
