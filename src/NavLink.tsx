import type { ComponentProps, ReactNode } from "react";
import NextLink from "next/link";
import { cx, isExternal } from "./lib/cx";
import { Icon, type IconName } from "./Icon";

type NavLinkProps = Omit<ComponentProps<"a">, "href" | "children"> & {
  href: string;
  children: ReactNode;
  /** Contact links show an icon; work links don't. */
  icon?: IconName;
};

/**
 * Figma: NavLink — coral link with a 3px underline on hover (.nav-item). Dark surfaces only.
 * Internal hrefs render via next/link for client-side navigation; external/mailto hrefs (per
 * `isExternal`) stay plain `<a target="_blank">` — next/link isn't meant for those.
 */
export function NavLink({ href, children, icon, className, ...props }: NavLinkProps) {
  const external = isExternal(href);
  const classes = cx(
    "inline-flex items-center gap-nav-item border-b-3 border-nav text-body text-link-inverse transition-colors hover:border-accent-hover",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link",
    className,
  );
  const content = (
    <>
      {icon && <Icon name={icon} size={20} className="shrink-0 text-icon-accent" />}
      {children}
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <NextLink href={href} className={classes} {...props}>
      {content}
    </NextLink>
  );
}

/**
 * Alias matching the design-system doc's "ContactLink" naming — same component. Contact nav
 * entries are just `NavLink` with an `icon`; there's no separate implementation in the source.
 */
export const ContactLink = NavLink;
