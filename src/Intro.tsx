import type { StaticImageData } from "next/image";
import { cx } from "./lib/cx";
import { NavGroup } from "./NavGroup";
import { NavLink } from "./NavLink";
import { Profile } from "./Profile";
import type { ContactLinkData } from "./types";

type IntroProfile = {
  name: string;
  title: string;
  intro: string;
  avatar: StaticImageData;
};

type IntroProps = {
  profile: IntroProfile;
  taglines: string[];
  contactLinks: ContactLinkData[];
  className?: string;
};

/**
 * Figma (Nav B): Intro — full-bleed bio + contact band below the TopBar, below 1280px.
 * Side padding matches the content grid (20 mobile / 40 tablet); 40 top and bottom.
 * Tablet: profile and contact side by side. Mobile: stacked.
 * Its visibility drives the TopBar identity (see MobileNav).
 *
 * Adapted from source: cataplasma.net's version imports `profile`, `contactLinks` and `taglines`
 * directly from `@/content/site`. Here they're props, so the component carries no app content.
 */
export function Intro({ profile, taglines, contactLinks, className }: IntroProps) {
  return (
    <section
      id="intro"
      aria-label="About"
      className={cx(
        "flex flex-col gap-xl bg-nav px-lg py-2xl md:flex-row md:justify-between md:gap-2xl md:px-2xl",
        className,
      )}
    >
      <Profile
        {...profile}
        taglines={taglines}
        aboutHref="#bio"
        showIntro={false}
        showAbout={false}
        className="md:flex-1"
      />
      <NavGroup title="Contact" className="md:w-50">
        {contactLinks.map((link) => (
          <NavLink key={link.label} href={link.href} icon={link.icon}>
            {link.label}
          </NavLink>
        ))}
      </NavGroup>
    </section>
  );
}
