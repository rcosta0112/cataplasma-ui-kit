import { NavGroup, NavLink } from "@studio-cataplasma/ui";

export default function NavGroupGallery() {
  return (
    <main className="gallery-section bg-nav">
      <h1 className="text-heading-name text-inverse">NavGroup</h1>
      <NavGroup title="Work">
        <NavLink href="#project-one">Project One</NavLink>
        <NavLink href="#project-two">Project Two</NavLink>
      </NavGroup>
    </main>
  );
}
