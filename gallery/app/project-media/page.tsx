import { LightboxProvider, ProjectMedia, ProjectVideo } from "@studio-cataplasma/ui";
import {
  columnMediaItems,
  galleryMediaItems,
  heroMediaItems,
  portraitMediaItems,
  posterHero,
  videoSource,
} from "../../lib/placeholders";

export default function ProjectMediaGallery() {
  return (
    <LightboxProvider>
      <main className="gallery-section bg-surface">
        <h1 className="text-heading-name text-primary">ProjectMedia</h1>

        <h2 className="text-heading-bar text-primary">layout=&quot;hero&quot;</h2>
        <div className="h-105 max-w-160">
          <ProjectMedia layout="hero" items={heroMediaItems} preload />
        </div>

        <h2 className="text-heading-bar text-primary">layout=&quot;hero-grid&quot;</h2>
        <div className="h-105 max-w-160">
          <ProjectMedia layout="hero-grid" items={heroMediaItems} />
        </div>

        <h2 className="text-heading-bar text-primary">layout=&quot;column&quot;</h2>
        <div className="max-w-160">
          <ProjectMedia layout="column" items={columnMediaItems} />
        </div>

        <h2 className="text-heading-bar text-primary">layout=&quot;gallery&quot;</h2>
        <div className="max-w-160">
          <ProjectMedia layout="gallery" items={galleryMediaItems} />
        </div>

        <h2 className="text-heading-bar text-primary">layout=&quot;portrait&quot;</h2>
        <div className="max-w-160">
          <ProjectMedia layout="portrait" items={portraitMediaItems} />
        </div>

        <h2 className="text-heading-bar text-primary">ProjectVideo</h2>
        <div className="h-60 max-w-80">
          <ProjectVideo video={videoSource} poster={posterHero} alt="Placeholder video loop" sizes="320px" />
        </div>
      </main>
    </LightboxProvider>
  );
}
