import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import {
  BehanceLogo,
  EnvelopeSimple,
  LinkedinLogo,
  MastodonLogo,
} from "@phosphor-icons/react/dist/ssr";
import type { SVGProps } from "react";

/** Contact icons: Phosphor, Light weight (Figma Icon/Email, Icon/LinkedIn, Icon/Mastodon, Icon/Behance). */
const PHOSPHOR = {
  email: EnvelopeSimple,
  linkedin: LinkedinLogo,
  mastodon: MastodonLogo,
  behance: BehanceLogo,
} satisfies Record<string, PhosphorIcon>;

/** UI glyphs from the original site (src/images/common); menu, play, pause and the carets are new. */
const ICONS = {
  "arrow-up": {
    viewBox: "0 0 15.84 15.84",
    d: "M15.84,6.92v2H3.84l5.5,5.5-1.42,1.42L0,7.92,7.92,0l1.42,1.42L3.84,6.92h12Z",
    rotate: 90,
  },
  // Carets: the arrow's head without the shaft, centered (same stroke and angle).
  "caret-left": {
    viewBox: "0 0 15.84 15.84",
    d: "M12.59,1.42,11.17,0,3.25,7.92l7.92,7.92,1.42-1.42L6.08,7.92Z",
  },
  "caret-right": {
    viewBox: "0 0 15.84 15.84",
    d: "M12.59,1.42,11.17,0,3.25,7.92l7.92,7.92,1.42-1.42L6.08,7.92Z",
    rotate: 180,
  },
  menu: { viewBox: "0 0 16 16", d: "M0,2h16v2H0ZM0,7h16v2H0ZM0,12h16v2H0Z" },
  play: { viewBox: "0 0 24 24", d: "M8,5v14l11-7Z" },
  pause: { viewBox: "0 0 24 24", d: "M6,5h4v14H6ZM14,5h4v14h-4Z" },
  close: {
    viewBox: "0 0 14 14",
    d: "M14,1.41l-1.41-1.41-5.59,5.59L1.41,0,0,1.41l5.59,5.59L0,12.59l1.41,1.41,5.59-5.59,5.59,5.59,1.41-1.41-5.59-5.59L14,1.41Z",
  },
} satisfies Record<string, { viewBox: string; d: string; rotate?: number }>;

export type IconName = keyof typeof PHOSPHOR | keyof typeof ICONS;
export const iconNames = [...Object.keys(PHOSPHOR), ...Object.keys(ICONS)] as IconName[];

type IconProps = Omit<SVGProps<SVGSVGElement>, "viewBox"> & {
  name: IconName;
  /** Rendered width and height in px. */
  size?: number;
};

/** Decorative by default (aria-hidden). Color comes from currentColor. */
export function Icon({ name, size = 24, ...props }: IconProps) {
  if (name in PHOSPHOR) {
    const Glyph = PHOSPHOR[name as keyof typeof PHOSPHOR];
    return <Glyph size={size} weight="light" aria-hidden="true" focusable="false" {...props} />;
  }
  const icon: { viewBox: string; d: string; rotate?: number } = ICONS[name as keyof typeof ICONS];
  const [, , w, h] = icon.viewBox.split(" ").map(Number);
  return (
    <svg
      width={size}
      height={size}
      viewBox={icon.viewBox}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d={icon.d}
        transform={icon.rotate ? `rotate(${icon.rotate} ${w / 2} ${h / 2})` : undefined}
      />
    </svg>
  );
}
