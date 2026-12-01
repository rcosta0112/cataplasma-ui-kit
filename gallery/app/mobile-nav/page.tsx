import { MobileNav } from "@studio-cataplasma/ui";
import { avatar, contactLinks, profile, workItems } from "../../lib/placeholders";

export default function MobileNavGallery() {
  return (
    <main className="min-h-dvh bg-canvas">
      <MobileNav
        name={profile.name}
        title={profile.title}
        avatar={avatar}
        work={workItems}
        contact={contactLinks}
      />
      <div id="intro" className="h-dvh bg-surface p-xl text-primary">
        Scroll down to see the TopBar identity (avatar, name, title) appear once this #intro
        section scrolls out of view. Open the burger menu to see the SideMenu slide in.
      </div>
    </main>
  );
}
