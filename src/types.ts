import type { StaticImageData } from "next/image";
import type { ReactNode } from "react";
import type { IconName } from "./Icon";
import type { VideoSource } from "./ProjectVideo";

/** One image or video inside a project's media block. */
export type MediaItem =
  | { kind: "image"; src: StaticImageData; alt: string; bordered?: boolean }
  | { kind: "video"; video: VideoSource; poster: StaticImageData; alt: string };

/** ProjectMedia layouts. */
export type MediaLayout = "hero" | "hero-grid" | "column" | "gallery" | "portrait";

export type MetaEntry = {
  /** Bold first line. Omit for a plain credit line. */
  label?: ReactNode;
  /** Value line. Omit for label-only entries (e.g. a date). */
  value?: ReactNode;
};

export type Cta = {
  label: string;
  /** Omit for a project that isn't out yet: the button renders disabled. */
  href?: string;
  /** The linked demo has no mobile support. */
  desktopOnly?: boolean;
};

export type Project = {
  /** Anchor id and nav target. */
  slug: string;
  /** Label in the Work nav (can differ from the title). */
  navLabel: string;
  title: string;
  media: { layout: MediaLayout; items: MediaItem[] };
  meta: MetaEntry[];
  cta?: Cta;
  /** Body copy, one entry per paragraph. */
  body: ReactNode[];
};

export type ContactLinkData = { label: string; href: string; icon: IconName };
