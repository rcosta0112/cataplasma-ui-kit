import { Button } from "@studio-cataplasma/ui";

export default function ButtonGallery() {
  return (
    <main className="gallery-section bg-surface">
      <h1 className="text-heading-name text-primary">Button</h1>
      <div className="gallery-row">
        <Button href="https://example.com">Visit site</Button>
        <Button href="#" disabled>
          Coming soon
        </Button>
        <Button href="https://example.com" desktopOnly>
          Desktop only
        </Button>
      </div>
    </main>
  );
}
