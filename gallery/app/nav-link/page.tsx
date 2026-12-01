import { ContactLink, NavLink } from "@studio-cataplasma/ui";

export default function NavLinkGallery() {
  return (
    <main className="gallery-section bg-nav">
      <h1 className="text-heading-name text-inverse">NavLink / ContactLink</h1>
      <div className="gallery-row">
        <NavLink href="#work">Work</NavLink>
        <NavLink href="https://example.com">External</NavLink>
        <ContactLink href="mailto:jane@example.com" icon="email">
          Email
        </ContactLink>
        <ContactLink href="https://linkedin.com/in/example" icon="linkedin">
          LinkedIn
        </ContactLink>
      </div>
    </main>
  );
}
