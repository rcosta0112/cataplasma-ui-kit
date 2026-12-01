import { Link } from "@studio-cataplasma/ui";

export default function LinkGallery() {
  return (
    <main className="gallery-section">
      <section className="bg-surface p-xl">
        <h1 className="text-heading-name text-primary">Link — tone=accent (on light surface)</h1>
        <p className="text-body text-primary">
          Body copy with an inline <Link href="https://example.com">external link</Link> and a{" "}
          <Link href="#section">same-page link</Link>.
        </p>
      </section>
      <section className="bg-nav p-xl">
        <h2 className="text-heading-nav text-inverse">Link — tone=inverse (on dark surface)</h2>
        <p className="text-body text-inverse">
          Inverse tone body copy with an inline{" "}
          <Link href="https://example.com" tone="inverse">
            external link
          </Link>
          .
        </p>
      </section>
    </main>
  );
}
