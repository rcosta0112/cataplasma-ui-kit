"use client";

import useEmblaCarousel from "embla-carousel-react";
import Image, { getImageProps } from "next/image";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { showModalWithoutRing } from "./lib/dialog";
import { cx } from "./lib/cx";
import { IconButton } from "./IconButton";
import { pickRendition, type VideoSource } from "./ProjectVideo";
import type { MediaItem } from "./types";

type OpenLightbox = (items: MediaItem[], index: number) => void;

const LightboxContext = createContext<OpenLightbox | null>(null);

/** Tablet and up. The prototype disabled popups at ≤960px over scroll traps; the native dialog and
 * scroll lock fix those, so tablets in portrait get it too. Phones stay off until after manual QA. */
const LIGHTBOX_QUERY = "(min-width: 601px)";

/**
 * Figma: Lightbox — full-screen media viewer built on the native <dialog>.
 * Opens on the clicked item. When the project has more than one item it becomes a
 * slider: drag/swipe (Embla Carousel), previous/next buttons, ←/→ keys and dots.
 */
export function LightboxProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [state, setState] = useState<{ items: MediaItem[]; index: number; key: number } | null>(
    null,
  );

  const open = useCallback<OpenLightbox>((items, index) => {
    if (!window.matchMedia(LIGHTBOX_QUERY).matches) return;
    setState((prev) => ({ items, index, key: (prev?.key ?? 0) + 1 }));
    showModalWithoutRing(dialogRef.current);
  }, []);

  const close = () => dialogRef.current?.close();

  return (
    <LightboxContext.Provider value={open}>
      {children}
      <dialog
        ref={dialogRef}
        tabIndex={-1}
        aria-label={state && state.items.length > 1 ? "Media slider" : "Media viewer"}
        onClose={() => setState(null)}
        className="m-0 h-dvh max-h-none w-dvw max-w-none bg-overlay p-0 outline-none backdrop:bg-overlay"
      >
        {state && (
          <Slider key={state.key} items={state.items} startIndex={state.index} onClose={close} />
        )}
        <IconButton
          icon="close"
          label="Close"
          variant="ghost"
          onClick={close}
          className="fixed top-lg right-lg z-20"
        />
      </dialog>
    </LightboxContext.Provider>
  );
}

/**
 * Previous/next sit 20–60px from the edges and the media box starts at 5vw, so below 1280px
 * (lg) they could overlap the media: there they're hidden, and the slider is swiped or driven
 * with ←/→ and the dots.
 */
const arrowStyles = "fixed top-1/2 -translate-y-1/2 max-lg:hidden";

type SliderProps = { items: MediaItem[]; startIndex: number; onClose: () => void };

function Slider({ items, startIndex, onClose }: SliderProps) {
  const isSlider = items.length > 1;
  const [viewportRef, embla] = useEmblaCarousel({
    loop: isSlider,
    startIndex,
    watchDrag: isSlider,
  });
  const [selected, setSelected] = useState(startIndex);
  const [sliding, setSliding] = useState(false);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);

  // Track the active slide and play only its video.
  useEffect(() => {
    if (!embla) return;
    const onSelect = () => {
      const index = embla.selectedScrollSnap();
      setSelected(index);
      embla.slideNodes().forEach((slide, i) => {
        const video = slide.querySelector("video");
        if (!video) return;
        if (i === index) video.play().catch(() => {});
        else video.pause();
      });
    };
    onSelect();
    embla.on("select", onSelect);
    return () => {
      embla.off("select", onSelect);
    };
  }, [embla]);

  // While slides move, the arrows drop behind the media (they'd otherwise cut across it).
  useEffect(() => {
    if (!embla) return;
    // `scroll` fires every frame, including Embla's long sub-pixel easing tail (~2s), so the
    // arrows come back once a frame moves less than ~1px, or 100ms after the last scroll.
    let timer: ReturnType<typeof setTimeout> | undefined;
    let last = embla.scrollProgress();
    const onScroll = () => {
      const progress = embla.scrollProgress();
      const px = Math.abs(progress - last) * embla.rootNode().clientWidth * items.length;
      last = progress;
      setSliding(px > 1);
      clearTimeout(timer);
      timer = setTimeout(() => setSliding(false), 100);
    };
    embla.on("scroll", onScroll);
    return () => {
      clearTimeout(timer);
      embla.off("scroll", onScroll);
    };
  }, [embla, items.length]);

  // ←/→ keys while the slider is open.
  useEffect(() => {
    if (!embla || !isSlider) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") embla.scrollNext();
      if (event.key === "ArrowLeft") embla.scrollPrev();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [embla, isSlider]);

  return (
    <div
      aria-roledescription={isSlider ? "carousel" : undefined}
      className="relative h-full"
      onPointerDown={(event) => (pointerStart.current = { x: event.clientX, y: event.clientY })}
      onClick={(event) => {
        // Clicking the empty area around the media closes the viewer — but not at the end of a drag.
        const start = pointerStart.current;
        const moved = start && Math.hypot(event.clientX - start.x, event.clientY - start.y) > 5;
        if (!moved && (event.target as HTMLElement).dataset.backdrop !== undefined) onClose();
      }}
    >
      <div
        ref={viewportRef}
        className={cx(
          "relative z-10 h-full overflow-hidden",
          isSlider && "cursor-grab active:cursor-grabbing",
        )}
      >
        <div className="flex h-full touch-pan-y">
          {items.map((item, i) => (
            <div
              key={i}
              data-backdrop=""
              role={isSlider ? "group" : undefined}
              aria-roledescription={isSlider ? "slide" : undefined}
              aria-label={isSlider ? `${i + 1} of ${items.length}` : undefined}
              className="flex h-full min-w-0 flex-[0_0_100%] items-center justify-center"
            >
              {item.kind === "image" ? (
                <Image
                  src={item.src}
                  alt={item.alt}
                  sizes="90vw"
                  draggable={false}
                  className="h-[90vh] w-[90vw] object-contain select-none"
                />
              ) : (
                <video
                  src={lightboxRendition(item.video)}
                  poster={getImageProps({ src: item.poster, alt: "", width: 960 }).props.src}
                  aria-label={item.alt}
                  preload="none"
                  muted
                  loop
                  playsInline
                  className="h-[90vh] w-[90vw] object-contain select-none"
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {isSlider && (
        <>
          <IconButton
            icon="caret-left"
            label="Previous"
            variant="ghost"
            onClick={() => embla?.scrollPrev()}
            className={cx(arrowStyles, "left-lg", sliding ? "z-0" : "z-20")}
          />
          <IconButton
            icon="caret-right"
            label="Next"
            variant="ghost"
            onClick={() => embla?.scrollNext()}
            className={cx(arrowStyles, "right-lg", sliding ? "z-0" : "z-20")}
          />
          <div className="fixed bottom-lg left-1/2 z-20 flex -translate-x-1/2 gap-xs">
            {items.map((item, i) => (
              <button
                key={i}
                type="button"
                onClick={() => embla?.scrollTo(i)}
                aria-label={`Show item ${i + 1} of ${items.length}`}
                aria-current={i === selected ? "true" : undefined}
                className={cx(
                  "size-2.5 cursor-pointer rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link",
                  i === selected ? "bg-accent" : "bg-ink",
                )}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

type LightboxTriggerProps = {
  /** All media of the project, in display order. */
  items: MediaItem[];
  /** Position of this element in `items`. */
  index: number;
  children: ReactNode;
};

/** Makes a media element open in the lightbox (tablet and up). */
export function LightboxTrigger({ items, index, children }: LightboxTriggerProps) {
  const open = useContext(LightboxContext);
  return (
    <div className="relative size-full">
      {children}
      {open && (
        <button
          type="button"
          onClick={() => open(items, index)}
          aria-label={`View larger: ${items[index].alt}`}
          className="absolute inset-0 cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-link max-[600px]:hidden"
        />
      )}
    </div>
  );
}

/** The rendition for a video contained in the 90vw × 90vh slide (client-only: the slider mounts on open). */
function lightboxRendition(video: VideoSource) {
  const box = Math.min(
    window.innerWidth * 0.9,
    window.innerHeight * 0.9 * (video.width / video.height),
  );
  return pickRendition(video, box);
}
