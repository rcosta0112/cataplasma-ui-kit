import { Icon, iconNames } from "@studio-cataplasma/ui";

export default function IconGallery() {
  return (
    <main className="gallery-section bg-surface text-primary">
      <h1 className="text-heading-name">Icon</h1>
      <div className="gallery-row">
        {iconNames.map((name) => (
          <div key={name} className="flex flex-col items-center gap-xs">
            <Icon name={name} size={24} />
            <span className="gallery-label">{name}</span>
          </div>
        ))}
      </div>
    </main>
  );
}
