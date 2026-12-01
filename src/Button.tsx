import type { ComponentProps, ReactNode } from "react";
import { cx, isExternal } from "./lib/cx";

type ButtonProps = Omit<ComponentProps<"a">, "href" | "children"> & {
  /** Omit with `disabled` for a placeholder ("Coming soon"): an `<a>` without href isn't a link. */
  href?: string;
  children: ReactNode;
  /** Figma State=Disabled. Rendered as an inert link. */
  disabled?: boolean;
  /** Demo that only works on desktop: the button is hidden below 768px (pair it with a "No mobile support." note). */
  desktopOnly?: boolean;
};

// Colours are set per state: cx doesn't merge conflicting utilities, so they can't override each other.
const enabledStyles = "border-accent text-link";
const disabledStyles = "pointer-events-none border-disabled text-disabled opacity-50";

/** Figma: Button — outline link button (.button). */
export function Button({
  href,
  children,
  disabled,
  desktopOnly,
  className,
  ...props
}: ButtonProps) {
  const external = href !== undefined && isExternal(href);
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-disabled={disabled || undefined}
      tabIndex={disabled ? -1 : undefined}
      className={cx(
        "inline-flex min-w-40 items-center justify-center rounded-sm border bg-surface px-3.75 py-xs text-center text-label",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link",
        disabled ? disabledStyles : enabledStyles,
        desktopOnly && "max-md:hidden",
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
}
