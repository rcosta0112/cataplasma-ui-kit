import type { StaticImageData } from "next/image";
import { NavGroup } from "./NavGroup";
import { NavLink } from "./NavLink";
import { Profile } from "./Profile";
import type { ContactLinkData } from "./types";

type NavProfile = {
  name: string;
  title: string;
  intro: string;
  avatar: StaticImageData;
};

type NavWorkItem = { slug: string; navLabel: string };

type NavProps = {
  profile: NavProfile;
  taglines: string[];
  contactLinks: ContactLinkData[];
  projects: NavWorkItem[];
};

/**
 * Figma: Nav (Layout=Sidebar) — the fixed 420px column, 1280px and up.
 * When the window is too short for it (see global.css), Work and Contact sit side by side
 * (nav-columns), then the padding and group headings tighten (nav-compact), so it doesn't scroll.
 * In columns the links don't wrap: the longest has ~5px to spare, and where text renders a little
 * wider (Chrome on Linux) a second line was enough to make the sidebar scroll again.
 * Below 1280px the page uses Nav B instead: MobileNav (TopBar + SideMenu) and the Intro card.
 *
 * Adapted from source: cataplasma.net's version imports `profile`, `contactLinks` and `taglines`
 * directly from `@/content/site`. Here they're props, so the component carries no app content.
 */
export function Nav({ profile, taglines, contactLinks, projects }: NavProps) {
  return (
    <header className="hidden bg-nav lg:fixed lg:inset-y-0 lg:left-0 lg:z-10 lg:block lg:w-105 lg:overflow-y-auto lg:p-3xl nav-compact:lg:py-2xl nav-compact:[&_h2]:leading-10">
      <div className="flex flex-col gap-xl">
        <Profile {...profile} taglines={taglines} aboutHref="#bio" />
        <nav
          aria-label="Main"
          className="flex flex-col gap-xl nav-columns:grid nav-columns:grid-cols-2 nav-columns:items-start nav-columns:[&_a]:whitespace-nowrap"
        >
          <NavGroup title="Work">
            {projects.map((p) => (
              <NavLink key={p.slug} href={`#${p.slug}`}>
                {p.navLabel}
              </NavLink>
            ))}
          </NavGroup>
          <NavGroup title="Contact">
            {contactLinks.map((link) => (
              <NavLink key={link.label} href={link.href} icon={link.icon}>
                {link.label}
              </NavLink>
            ))}
          </NavGroup>
        </nav>
      </div>
    </header>
  );
}
