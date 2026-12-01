import type { ReactNode } from "react";
import { cx } from "./lib/cx";

type MetaItemProps = {
  /** Bold first line (Made using, Roles…). Omit for a plain credit line. */
  label?: ReactNode;
  /** Value line. May contain links. Omit for label-only entries such as a date. */
  children?: ReactNode;
  className?: string;
};

/** Figma: MetaItem — one fact in the project meta column: <p><strong>Label</strong><br/>Value</p>. */
export function MetaItem({ label, children, className }: MetaItemProps) {
  return (
    <p className={cx("text-body text-primary", className)}>
      {label && <strong className="block text-body-strong">{label}</strong>}
      {children}
    </p>
  );
}

/** Alias matching the design-system doc's "MetaBlock" naming — same component, same markup. */
export const MetaBlock = MetaItem;
