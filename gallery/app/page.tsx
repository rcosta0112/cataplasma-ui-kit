import Link from "next/link";

const routes = [
  ["/button", "Button"],
  ["/icon", "Icon"],
  ["/icon-button", "IconButton"],
  ["/avatar", "Avatar"],
  ["/link", "Link"],
  ["/nav-link", "NavLink / ContactLink"],
  ["/nav-group", "NavGroup"],
  ["/nav", "Nav"],
  ["/mobile-nav", "MobileNav"],
  ["/intro", "Intro"],
  ["/profile", "Profile"],
  ["/random-tagline", "RandomTagline"],
  ["/meta-item", "MetaItem / MetaBlock"],
  ["/project-media", "ProjectMedia / ProjectVideo"],
  ["/project-card", "ProjectCard"],
  ["/lightbox", "Lightbox"],
  ["/scroll-top", "ScrollTop"],
  ["/layout-primitives", "Section / Container / Stack / Grid"],
] as const;

export default function Home() {
  return (
    <main className="gallery-section bg-surface">
      <h1 className="text-heading-name text-primary">Studio Cataplasma — Component Gallery</h1>
      <p className="text-body text-primary">
        Internal visual and accessibility testing surface for <code>@studio-cataplasma/ui</code>.
      </p>
      <ul className="flex flex-col gap-sm">
        {routes.map(([href, label]) => (
          <li key={href}>
            <Link href={href} className="text-link underline">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
