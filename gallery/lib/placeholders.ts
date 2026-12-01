import avatar from "../assets/avatar.png";
import posterHero from "../assets/poster-hero.png";
import posterPortrait from "../assets/poster-portrait.png";
import posterTile from "../assets/poster-tile.png";
import type { ContactLinkData, MediaItem, Project } from "@studio-cataplasma/ui";

export { avatar, posterHero, posterPortrait, posterTile };

export const profile = {
  name: "Jane Doe",
  title: "Digital Designer",
  intro: "Placeholder intro copy for the gallery — not real portfolio content.",
  avatar,
};

export const taglines = [
  "Mostly water and a bit of carbon.",
  "Terrible at chess.",
  "Still learning.",
];

export const contactLinks: ContactLinkData[] = [
  { label: "Email", href: "mailto:jane@example.com", icon: "email" },
  { label: "LinkedIn", href: "https://linkedin.com/in/example", icon: "linkedin" },
  { label: "Mastodon", href: "https://mastodon.social/@example", icon: "mastodon" },
  { label: "Behance", href: "https://behance.net/example", icon: "behance" },
];

export const workItems = [
  { slug: "project-one", navLabel: "Project One", label: "Project One" },
  { slug: "project-two", navLabel: "Project Two", label: "Project Two" },
];

/** A fake video source: no renditions actually load in the gallery, this just exercises the shape. */
export const videoSource = {
  width: 1280,
  height: 720,
  duration: 6,
  renditions: [{ width: 1280, height: 720, src: "/placeholder.mp4", bytes: 0 }],
};

export const heroMediaItems: MediaItem[] = [
  { kind: "image", src: posterHero, alt: "Placeholder hero image" },
  { kind: "image", src: posterTile, alt: "Placeholder tile image", bordered: true },
  { kind: "image", src: posterTile, alt: "Placeholder tile image 2" },
  { kind: "image", src: posterTile, alt: "Placeholder tile image 3" },
];

export const galleryMediaItems: MediaItem[] = [
  { kind: "image", src: posterHero, alt: "Placeholder gallery hero" },
  { kind: "image", src: posterTile, alt: "Placeholder gallery tile 1" },
  { kind: "image", src: posterTile, alt: "Placeholder gallery tile 2" },
];

export const columnMediaItems: MediaItem[] = [
  { kind: "image", src: posterHero, alt: "Placeholder column image 1" },
  { kind: "image", src: posterHero, alt: "Placeholder column image 2" },
];

export const portraitMediaItems: MediaItem[] = [
  { kind: "image", src: posterPortrait, alt: "Placeholder portrait image" },
];

export const sampleProject: Project = {
  slug: "project-one",
  navLabel: "Project One",
  title: "Project One",
  media: { layout: "hero-grid", items: heroMediaItems },
  meta: [
    { label: "Made using", value: "Blender, Figma" },
    { label: "Roles", value: "3D, direction" },
  ],
  cta: { label: "Visit site", href: "https://example.com" },
  body: [
    "Placeholder body copy for the gallery's ProjectCard route — not real project content.",
    "A second paragraph to check line length against the 59ch measure.",
  ],
};
