import type { StaticImageData } from "next/image";
import { Avatar } from "./Avatar";
import { cx } from "./lib/cx";
import { NavLink } from "./NavLink";
import { RandomTagline } from "./RandomTagline";

type ProfileProps = {
  name: string;
  title: string;
  taglines: string[];
  intro: string;
  avatar: StaticImageData;
  aboutHref: string;
  /** Figma "Show intro" — the one-line blurb. */
  showIntro?: boolean;
  /** Figma "Show about link". */
  showAbout?: boolean;
  className?: string;
};

/** Figma: Profile — bio block (.nav-bio). The name is the page's h1. */
export function Profile({
  name,
  title,
  taglines,
  intro,
  avatar,
  aboutHref,
  showIntro = true,
  showAbout = true,
  className,
}: ProfileProps) {
  return (
    <div className={cx("flex flex-col gap-sm text-inverse", className)}>
      <div className="flex flex-col">
        <Avatar src={avatar} width={64} className="mb-xs size-16" />
        <h1 className="text-heading-name">{name}</h1>
      </div>
      <p className="flex flex-col">
        <span>{title}</span>
        <RandomTagline items={taglines} />
      </p>
      {showIntro && <p>{intro}</p>}
      {showAbout && (
        <p>
          <NavLink href={aboutHref}>About me</NavLink>
        </p>
      )}
    </div>
  );
}
