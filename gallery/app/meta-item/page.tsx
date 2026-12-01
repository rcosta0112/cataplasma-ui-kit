import { MetaBlock, MetaItem } from "@studio-cataplasma/ui";

export default function MetaItemGallery() {
  return (
    <main className="gallery-section bg-surface">
      <h1 className="text-heading-name text-primary">MetaItem / MetaBlock</h1>
      <div className="flex flex-col gap-paragraph">
        <MetaItem label="Made using">Blender, Figma</MetaItem>
        <MetaBlock label="Roles">3D, direction</MetaBlock>
        <MetaItem>2026</MetaItem>
      </div>
    </main>
  );
}
