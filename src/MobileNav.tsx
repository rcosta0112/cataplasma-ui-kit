"use client";

import type { StaticImageData } from "next/image";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Avatar } from "./Avatar";
import { cx } from "./lib/cx";
import { showModalWithoutRing } from "./lib/dialog";
import { IconButton } from "./IconButton";
import { NavGroup } from "./NavGroup";
import { NavLink } from "./NavLink";
import type { ContactLinkData } from "./types";

const SLIDE_MS = 300;

type MobileNavProps = {
  name: string;
  title: string;
  avatar: StaticImageData;
  work: { slug: string; label: string }[];
  contact: ContactLinkData[];
};

/**
 * Figma (Nav B): TopBar + SideMenu, below 1280px.
 * - TopBar is sticky. Its identity (avatar, name, title) appears once the Intro card has
 *   scrolled out of view; until then only the burger shows.
 * - SideMenu is a modal <dialog> that slides in from the right: 360px over a dark overlay on
 *   tablets, full screen on phones. Its close button sits exactly on the burger.
 */
export function MobileNav({ name, title, avatar, work, contact }: MobileNavProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [shown, setShown] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Show the identity in the bar once #intro is no longer visible below the bar.
  useEffect(() => {
    const intro = document.getElementById("intro");
    if (!intro) return;
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting), {
      rootMargin: "-64px 0px 0px 0px",
    });
    observer.observe(intro);
    return () => observer.disconnect();
  }, []);

  const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const open = () => {
    showModalWithoutRing(dialogRef.current);
    requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
  };

  const close = (immediate = false) => {
    setShown(false);
    const delay = immediate || reducedMotion() ? 0 : SLIDE_MS;
    window.setTimeout(() => dialogRef.current?.close(), delay);
  };

  // Work links: close the menu first (the page is scroll-locked while it is open), then jump.
  const goTo = (event: MouseEvent<HTMLAnchorElement>, slug: string) => {
    event.preventDefault();
    close(true);
    window.setTimeout(() => {
      document.getElementById(slug)?.scrollIntoView();
      history.pushState(null, "", `#${slug}`);
    }, 0);
  };

  return (
    <>
      <div className="sticky top-0 z-20 flex h-16 items-center justify-between bg-nav px-lg md:px-md lg:hidden">
        <div
          aria-hidden={!scrolled}
          className={cx(
            "flex items-center gap-sm transition-opacity duration-200",
            scrolled ? "opacity-100" : "pointer-events-none opacity-0",
          )}
        >
          <Avatar src={avatar} width={40} className="size-10" />
          <div className="flex flex-col text-inverse">
            <span className="text-heading-bar">{name}</span>
            <span className="text-caption">{title}</span>
          </div>
        </div>
        <IconButton
          icon="menu"
          label="Open menu"
          variant="ghost"
          aria-haspopup="dialog"
          aria-controls="side-menu"
          onClick={open}
        />
      </div>

      <dialog
        id="side-menu"
        ref={dialogRef}
        tabIndex={-1}
        aria-label="Menu"
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClick={(event) => {
          // A click outside the panel lands on the dialog's backdrop: close.
          const rect = event.currentTarget.getBoundingClientRect();
          if (event.clientX < rect.left) close();
        }}
        className={cx(
          "fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-none bg-nav p-0 outline-none md:w-90 lg:hidden",
          "transition-transform duration-300 ease-out motion-reduce:transition-none",
          "backdrop:bg-canvas/60 backdrop:transition-opacity backdrop:duration-300",
          shown ? "translate-x-0 backdrop:opacity-100" : "translate-x-full backdrop:opacity-0",
        )}
      >
        <div className="relative flex h-full flex-col justify-center gap-xl px-lg py-2xl md:px-2xl">
          <IconButton
            icon="close"
            label="Close menu"
            variant="ghost"
            onClick={() => close()}
            className="absolute top-3 right-lg md:right-md"
          />
          <NavGroup title="Work">
            {work.map((item) => (
              <NavLink key={item.slug} href={`#${item.slug}`} onClick={(e) => goTo(e, item.slug)}>
                {item.label}
              </NavLink>
            ))}
          </NavGroup>
          <NavGroup title="Contact">
            {contact.map((link) => (
              <NavLink key={link.label} href={link.href} icon={link.icon}>
                {link.label}
              </NavLink>
            ))}
          </NavGroup>
        </div>
      </dialog>
    </>
  );
}
