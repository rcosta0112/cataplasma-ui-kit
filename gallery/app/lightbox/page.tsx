import { LightboxProvider, LightboxTrigger, ProjectImage } from "@studio-cataplasma/ui";
import { heroMediaItems } from "../../lib/placeholders";

export default function LightboxGallery() {
  return (
    <LightboxProvider>
      <main className="gallery-section bg-surface text-primary">
        <h1 className="text-heading-name text-primary">Lightbox</h1>
        <p className="text-body">
          Click a thumbnail (tablet-width viewport or wider) to open the full-screen slider.
        </p>
        <div className="gallery-row">
          {heroMediaItems.map((item, i) => (
            <div key={i} className="size-40 overflow-hidden">
              <LightboxTrigger items={heroMediaItems} index={i}>
                {item.kind === "image" && (
                  <ProjectImage src={item.src} alt={item.alt} sizes="160px" bordered={item.bordered} />
                )}
              </LightboxTrigger>
            </div>
          ))}
        </div>
      </main>
    </LightboxProvider>
  );
}
