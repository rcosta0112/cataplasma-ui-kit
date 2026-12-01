import Image, { type StaticImageData } from "next/image";
import { cx } from "./lib/cx";

type AvatarProps = {
  src: StaticImageData;
  /** next/image `width` hint used for the optimizer, not layout — layout comes from `className`. */
  width: number;
  /** Tailwind sizing class, e.g. `size-16` (Profile, 64px) or `size-10` (MobileNav bar, 40px). */
  className?: string;
};

/**
 * Net-new: extracted from the repeated `<Image ... rounded-full object-cover />` markup inlined
 * in Profile and MobileNav in the source (no standalone Avatar existed there). Renders the exact
 * same classes those call sites used, parameterized by size, so output is unchanged.
 */
export function Avatar({ src, width, className }: AvatarProps) {
  return (
    <Image src={src} alt="" width={width} className={cx("rounded-full object-cover", className)} />
  );
}
