import { RandomTagline } from "@studio-cataplasma/ui";
import { taglines } from "../../lib/placeholders";

export default function RandomTaglineGallery() {
  return (
    <main className="gallery-section bg-nav">
      <h1 className="text-heading-name text-inverse">RandomTagline</h1>
      <p className="text-inverse">
        <RandomTagline items={taglines} />
      </p>
    </main>
  );
}
