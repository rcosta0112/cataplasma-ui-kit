import { Children, type ReactNode } from "react";
import { cx } from "./lib/cx";

type NavGroupProps = {
  title: string;
  /** NavLink elements (Figma: Links slot). */
  children: ReactNode;
  className?: string;
};

/** Figma: NavGroup — titled list of nav links (.nav-block). */
export function NavGroup({ title, children, className }: NavGroupProps) {
  return (
    <div className={cx("flex flex-col items-start", className)}>
      <h2 className="text-heading-nav text-inverse">{title}</h2>
      <ul className="flex flex-col items-start gap-nav-item">
        {Children.map(children, (child) => (child ? <li>{child}</li> : null))}
      </ul>
    </div>
  );
}
