import { cx } from "./lib/cx";
import { LightboxTrigger } from "./Lightbox";
import { ProjectImage } from "./ProjectImage";
import { ProjectVideo } from "./ProjectVideo";
import type { MediaItem, MediaLayout } from "./types";

type ProjectMediaProps = {
  layout: MediaLayout;
  items: MediaItem[];
  /** First project on the page: preload the first item (it is the LCP element). */
  preload?: boolean;
};

/**
 * .project-hero: the media element itself gets min-height 420 from 480px. Below that, images keep
 * their own ratio (a 420px floor on a ~350px column cropped them to portrait) and videos are 4:3.
 */
const heroMedia = "sm:[&_[data-media]]:min-h-105 max-sm:[&_video]:aspect-4/3";

/**
 * Content column width per range (doc/viewport-device-audit.md): 20px side padding below 768,
 * 40px from 768, the 420px sidebar from 1280, and the 880px cap from 1380.
 */
const columns = [
  { min: 1380, col: "880px" },
  { min: 1280, col: "(100vw - 500px)" },
  { min: 768, col: "(100vw - 80px)" },
  { min: 480, col: "(100vw - 40px)" },
  { min: 0, col: "(100vw - 40px)" },
];

/**
 * Builds a `sizes` attribute from a slot's width in each range. Phone ranges get an extra
 * (min-resolution: 2.5dppx) entry scaled by 2/3, so 3× screens download the 2× file.
 */
function slotSizes(width: (col: string, min: number) => string) {
  return columns
    .flatMap(({ min, col }) => {
      const w = width(col, min);
      const media = min ? `(min-width: ${min}px)` : "";
      const and = media ? `${media} and ` : "";
      return [
        ...(min < 768 ? [`${and}(min-resolution: 2.5dppx) calc(${w} * 2 / 3)`] : []),
        `${media} calc(${w})`.trim(),
      ];
    })
    .join(", ");
}

/** Slot widths of each layout (grid gaps: 16px, 8px for the 3-up row below 480). */
const sizes = {
  full: slotSizes((col) => col),
  gridHero: slotSizes((col, min) => (min >= 480 ? `(${col} - 16px) * 5 / 7` : col)),
  gridTile: slotSizes((col, min) =>
    min >= 480 ? `(${col} - 16px) * 2 / 7` : `(${col} - 16px) / 3`,
  ),
  galleryTile: slotSizes((col) => `(${col} - 16px) / 2`),
  portrait: "(min-resolution: 2.5dppx) 171px, 256px",
};

/**
 * Figma: ProjectMedia — the five media arrangements of the prototype.
 *   hero       .project-hero               single item, min-height 420 (below 480px: own ratio, video 4:3)
 *   hero-grid  .project-screenshots        2.5fr / 1fr, hero spans 3 rows; below 480px hero on top + 3 in a row, at their own ratio
 *   column     .project-screenshots-column stacked wide images
 *   gallery    .illustrations-screenshots  2 columns, hero spans both
 *   portrait   .bio-hero                   256px, offset 38% (centered below 480px); decorative, no lightbox
 */
export function ProjectMedia({ layout, items, preload }: ProjectMediaProps) {
  if (layout === "hero") {
    return (
      <Slot items={items} index={0} sizes={sizes.full} preload={preload} className={heroMedia} />
    );
  }

  if (layout === "hero-grid") {
    return (
      <div className="grid grid-cols-[2.5fr_1fr] gap-md max-sm:grid-cols-3 max-sm:gap-xs">
        <Slot
          items={items}
          index={0}
          sizes={sizes.gridHero}
          preload={preload}
          className={cx("row-span-3 max-sm:col-span-3 max-sm:row-span-1", heroMedia)}
        />
        {items.slice(1).map((_, i) => (
          <Slot key={i} items={items} index={i + 1} sizes={sizes.gridTile} />
        ))}
      </div>
    );
  }

  if (layout === "column") {
    return (
      <div className="flex flex-col gap-md">
        {items.map((_, i) => (
          <Slot key={i} items={items} index={i} sizes={sizes.full} preload={preload && i === 0} />
        ))}
      </div>
    );
  }

  if (layout === "gallery") {
    return (
      <div className="grid grid-cols-2 gap-md">
        <Slot items={items} index={0} sizes={sizes.full} preload={preload} className="col-span-2" />
        {items.slice(1).map((_, i) => (
          <Slot key={i} items={items} index={i + 1} sizes={sizes.galleryTile} />
        ))}
      </div>
    );
  }

  // portrait
  return (
    <Slot
      items={items}
      index={0}
      sizes={sizes.portrait}
      preload={preload}
      expandable={false}
      className="ml-[38%] w-64 [clip-path:inset(2px)] max-sm:mx-auto"
    />
  );
}

type SlotProps = {
  /** All media of the project — the lightbox slides through them. */
  items: MediaItem[];
  index: number;
  sizes: string;
  preload?: boolean;
  /** Opens the lightbox on click (default). Off for decorative media. */
  expandable?: boolean;
  className?: string;
};

function Slot({ items, index, sizes, preload, expandable = true, className }: SlotProps) {
  const item = items[index];
  const media =
    item.kind === "image" ? (
      <ProjectImage
        src={item.src}
        alt={item.alt}
        bordered={item.bordered}
        sizes={sizes}
        preload={preload}
      />
    ) : (
      <ProjectVideo
        video={item.video}
        poster={item.poster}
        alt={item.alt}
        sizes={sizes}
        preload={preload}
      />
    );
  return (
    <div className={cx("overflow-hidden", className)}>
      {expandable ? (
        <LightboxTrigger items={items} index={index}>
          {media}
        </LightboxTrigger>
      ) : (
        media
      )}
    </div>
  );
}
