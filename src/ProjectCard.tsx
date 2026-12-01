import { Button } from "./Button";
import { MetaItem } from "./MetaItem";
import { ProjectMedia } from "./ProjectMedia";
import type { Project } from "./types";

/**
 * Figma: ProjectCard — one portfolio entry (.project).
 * Two column (details 1.4fr / body 2.5fr) from 480px up, stacked below.
 */
type ProjectCardProps = {
  project: Project;
  /** First card on the page: preload its first media item. */
  preload?: boolean;
};

export function ProjectCard({ project, preload }: ProjectCardProps) {
  const { slug, title, media, meta, cta, body } = project;
  return (
    <article
      id={slug}
      aria-labelledby={`${slug}-title`}
      className="flex scroll-mt-22 flex-col gap-lg lg:scroll-mt-xl"
    >
      <ProjectMedia layout={media.layout} items={media.items} preload={preload} />
      <h2 id={`${slug}-title`} className="text-heading-project">
        {title}
      </h2>
      <div className="grid gap-x-2xl gap-y-md pb-lg sm:grid-cols-[1.4fr_2.5fr]">
        <div className="flex flex-col justify-between gap-md">
          <div className="flex flex-col gap-paragraph">
            {meta.map((entry, i) => (
              <MetaItem key={i} label={entry.label}>
                {entry.value}
              </MetaItem>
            ))}
          </div>
          {cta && (
            <div className="flex flex-col items-start gap-xs">
              <Button href={cta.href} disabled={!cta.href} desktopOnly={cta.desktopOnly}>
                {cta.label}
              </Button>
              {cta.desktopOnly && <p className="text-caption md:hidden">No mobile support.</p>}
            </div>
          )}
        </div>
        <div className="flex max-w-[59ch] flex-col gap-paragraph">
          {body.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
