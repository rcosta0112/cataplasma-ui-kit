import { LightboxProvider, ProjectCard } from "@studio-cataplasma/ui";
import { sampleProject } from "../../lib/placeholders";

export default function ProjectCardGallery() {
  return (
    <LightboxProvider>
      <main className="gallery-section bg-surface text-primary">
        <h1 className="text-heading-name text-primary">ProjectCard</h1>
        <div className="max-w-180">
          <ProjectCard project={sampleProject} preload />
        </div>
      </main>
    </LightboxProvider>
  );
}
