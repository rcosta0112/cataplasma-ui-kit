import Image, { type StaticImageData } from "next/image";
import { cx } from "./lib/cx";

type ProjectImageProps = {
  src: StaticImageData;
  alt: string;
  /** Figma Border=On — 1px hairline (img.border on the prototype). */
  bordered?: boolean;
  /** Responsive sizes hint for next/image (set by the media layout). */
  sizes: string;
  /** Preload in the <head>: only for the LCP image. */
  preload?: boolean;
  className?: string;
};

/** Figma: Media/Image — still image, object-fit cover (no placeholder: the slot shows the surface until it loads). */
export function ProjectImage({ src, alt, bordered, sizes, preload, className }: ProjectImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      sizes={sizes}
      preload={preload}
      data-media=""
      className={cx("block size-full object-cover", bordered && "border border-subtle", className)}
    />
  );
}
