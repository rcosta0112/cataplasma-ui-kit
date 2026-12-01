import { Avatar } from "@studio-cataplasma/ui";
import { avatar } from "../../lib/placeholders";

export default function AvatarGallery() {
  return (
    <main className="gallery-section bg-nav">
      <h1 className="text-heading-name text-inverse">Avatar</h1>
      <div className="gallery-row">
        <Avatar src={avatar} width={64} className="size-16" />
        <Avatar src={avatar} width={40} className="size-10" />
      </div>
    </main>
  );
}
