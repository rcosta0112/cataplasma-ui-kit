import { Profile } from "@studio-cataplasma/ui";
import { profile, taglines } from "../../lib/placeholders";

export default function ProfileGallery() {
  return (
    <main className="gallery-section bg-nav">
      <h1 className="text-heading-name text-inverse">Profile</h1>
      <Profile {...profile} taglines={taglines} aboutHref="#bio" />
    </main>
  );
}
