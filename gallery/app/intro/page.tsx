import { Intro } from "@studio-cataplasma/ui";
import { contactLinks, profile, taglines } from "../../lib/placeholders";

export default function IntroGallery() {
  return (
    <main className="gallery-section">
      <h1 className="bg-surface p-xl text-heading-name text-primary">Intro</h1>
      <Intro profile={profile} taglines={taglines} contactLinks={contactLinks} />
    </main>
  );
}
