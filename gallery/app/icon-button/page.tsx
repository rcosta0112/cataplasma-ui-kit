import { IconButton } from "@studio-cataplasma/ui";

export default function IconButtonGallery() {
  return (
    <main className="gallery-section bg-nav">
      <h1 className="text-heading-name text-inverse">IconButton</h1>
      <div className="gallery-row">
        <IconButton icon="close" label="Close" variant="filled" />
        <IconButton icon="close" label="Close" variant="ghost" />
        <IconButton icon="menu" label="Open menu" variant="filled" />
        <IconButton icon="arrow-up" label="Back to top" variant="filled" />
        <IconButton icon="caret-left" label="Previous" variant="ghost" />
        <IconButton icon="caret-right" label="Next" variant="ghost" />
        <IconButton icon="play" label="Play video" variant="filled" />
        <IconButton icon="pause" label="Pause video" variant="filled" />
      </div>
    </main>
  );
}
