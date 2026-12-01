import { Nav } from "@studio-cataplasma/ui";
import { contactLinks, profile, taglines, workItems } from "../../lib/placeholders";

export default function NavGallery() {
  return (
    <main className="min-h-dvh">
      <Nav profile={profile} taglines={taglines} contactLinks={contactLinks} projects={workItems} />
      <p className="bg-surface p-xl text-primary lg:ml-105">
        Nav renders as a fixed 420px sidebar from 1280px up. Resize the viewport above 1280px wide
        to see it; below that it is hidden (that range uses MobileNav + Intro instead).
      </p>
    </main>
  );
}
