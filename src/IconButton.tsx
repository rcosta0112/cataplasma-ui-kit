import type { ComponentProps } from "react";
import { cx } from "./lib/cx";
import { Icon, type IconName } from "./Icon";

type IconButtonProps = Omit<ComponentProps<"button">, "children"> & {
  icon: IconName;
  /** Accessible name — the button has no visible text. */
  label: string;
  /** Figma Style: filled = coral circle, white glyph; ghost = no background, coral glyph. */
  variant?: "filled" | "ghost";
};

/** Figma: IconButton — round 40px button, never bordered (only project CTAs have borders). */
export function IconButton({
  icon,
  label,
  variant = "filled",
  type = "button",
  className,
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      className={cx(
        "inline-flex size-10 cursor-pointer items-center justify-center rounded-full transition-colors",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link",
        variant === "filled"
          ? "bg-accent text-icon-inverse hover:bg-accent-hover"
          : "text-accent hover:text-accent-hover",
        className,
      )}
      {...props}
    >
      <Icon name={icon} size={icon === "close" ? 14 : 16} />
    </button>
  );
}
