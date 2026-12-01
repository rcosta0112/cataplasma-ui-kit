"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cx } from "./lib/cx";
import { Icon } from "./Icon";

/** One H.264 file of the rendition ladder (scripts/media/encode-video.mjs in cataplasma.net). */
export type VideoRendition = { width: number; height: number; src: string; bytes: number };

/** A video's entry in content/media/videos.json; renditions are sorted by width. */
export type VideoSource = {
  width: number;
  height: number;
  duration: number;
  renditions: VideoRendition[];
};

/**
 * The smallest rendition with at least 90% of the pixels a box needs at min(DPR, 2),
 * or the largest one (doc/viewport-device-audit.md).
 */
export function pickRendition(video: VideoSource, cssWidth: number) {
  const need = cssWidth * Math.min(window.devicePixelRatio || 1, 2) * 0.9;
  return (video.renditions.find((r) => r.width >= need) ?? video.renditions.at(-1)!).src;
}

type ProjectVideoProps = {
  video: VideoSource;
  poster: StaticImageData;
  /** Describes the loop; exposed as the video's accessible name. */
  alt: string;
  /** Slot sizes for the poster (same as an image in that slot). */
  sizes: string;
  /** Preload the poster: only for the LCP slot. */
  preload?: boolean;
  className?: string;
};

/**
 * Figma: Media/Video — muted autoplay loop.
 * The poster is a next/image under the video, so it gets the image ladder (AVIF/WebP) and can
 * be preloaded. The video's file is picked from the rendition ladder by slot width when it first
 * plays; it loads and plays only while on screen, never autoplays with prefers-reduced-motion,
 * and offers a pause/play control (WCAG 2.2.2): while playing it appears on hover or focus, and
 * stays visible on touch screens, which can't hover.
 */
export function ProjectVideo({ video, poster, alt, sizes, preload, className }: ProjectVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const paused = userPaused ?? reducedMotion;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !paused) play(el, video);
        else el.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [userPaused, video]);

  const toggle = () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) {
      setUserPaused(false);
      play(el, video);
    } else {
      setUserPaused(true);
      el.pause();
    }
  };

  return (
    <div className={cx("group relative size-full", className)}>
      <Image src={poster} alt="" fill sizes={sizes} preload={preload} className="object-cover" />
      <video
        ref={ref}
        aria-label={alt}
        muted
        loop
        playsInline
        preload="none"
        data-media=""
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        style={{ "--ratio": `${video.width} / ${video.height}` } as CSSProperties}
        className="relative block aspect-(--ratio) size-full object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause video" : "Play video"}
        className={cx(
          "absolute right-xs bottom-xs z-10 inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-overlay/70 text-inverse transition-opacity",
          "focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-link",
          playing
            ? "opacity-0 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
            : "opacity-100",
        )}
      >
        <Icon name={playing ? "pause" : "play"} size={16} />
      </button>
    </div>
  );
}

/** Sets the rendition for the element's current width on first play, then plays. */
function play(el: HTMLVideoElement, video: VideoSource) {
  if (!el.getAttribute("src")) el.src = pickRendition(video, el.getBoundingClientRect().width);
  el.play().catch(() => {});
}
