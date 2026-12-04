import type { ComponentProps, ReactNode } from "react";
import NextLink from "next/link";
import { cx, isExternal } from "./lib/cx";

type LinkProps = Omit<ComponentProps<"a">, "href" | "children"> & {
  href: string;
  children: ReactNode;
  /**
   * `accent` (default): inline body-copy link — the base `a { color: var(--color-text-link) }`
   * rule (styles/global.css) plus an explicit underline, matching how inline links actually render
   * in content/projects.tsx (`className="underline underline-offset-2"`). Tailwind's preflight
   * resets `a { text-decoration: inherit }`, so the underline does not come from the browser
   * default — it must be set explicitly, same as the source does. design-system.md: "Inline links
   * in body copy are underlined, so they aren't told apart by colour alone" (WCAG 1.4.1).
   * `inverse`: for dark surfaces — the coral fill color. Keeps the same underline as `accent`
   * (just not NavLink's hover-triggered border) — coral-on-dark-nav text alone is 2.8:1 against
   * surrounding inverse body text, under the 3:1 WCAG 1.4.1 needs when color is the only cue, so
   * an inline inverse link still needs the underline to be told apart without relying on color.
   */
  tone?: "accent" | "inverse";
};

/**
 * Net-new: generic inline link for body copy (design-system.md inventory: `Link — tone: accent |
 * inverse, external`). No separate component existed in the source — body links were plain `<a>`
 * tags with `className="underline underline-offset-2"` repeated at each call site (content/projects.tsx).
 * This centralizes that pattern. Kept deliberately minimal: no visual behavior beyond what's
 * attested in app/globals.css, content/projects.tsx, and design-system.md. Internal hrefs render
 * via next/link for client-side navigation; external/mailto hrefs (per `isExternal`) stay plain
 * `<a target="_blank">` — next/link isn't meant for those.
 */
export function Link({ href, children, tone = "accent", className, ...props }: LinkProps) {
  const external = isExternal(href);
  const classes = cx(
    "underline underline-offset-2",
    tone === "inverse" && "text-link-inverse",
    className,
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <NextLink href={href} className={classes} {...props}>
      {children}
    </NextLink>
  );
}
