import { ScrollTop } from "@studio-cataplasma/ui";

export default function ScrollTopGallery() {
  return (
    <main className="h-[200vh] bg-surface p-xl text-primary">
      <h1 className="text-heading-name text-primary">ScrollTop</h1>
      <p>
        Scroll down more than one viewport height (and resize below 1280px — it is hidden at
        lg and up) to see the back-to-top button appear in the bottom-right corner.
      </p>
      <ScrollTop />
    </main>
  );
}
