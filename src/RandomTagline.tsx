"use client";

import { useEffect, useState } from "react";

const INTERVAL_MS = 5000;
const SCRAMBLE_FRAMES = 10;
const FRAME_MS = 20;

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * The rotating line under the title. Every 5s it flickers through random
 * entries (10 frames at 20ms) and settles on the next one from a shuffled deck.
 * Pauses in background tabs; with prefers-reduced-motion it swaps without the flicker.
 */
export function RandomTagline({ items }: { items: string[] }) {
  const [text, setText] = useState(items[0]);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let deck = shuffle(items.slice(1));
    let frame: ReturnType<typeof setInterval> | undefined;

    const next = () => {
      if (deck.length === 0) deck = shuffle(items);
      return deck.pop()!;
    };

    const tick = () => {
      if (document.hidden) return;
      const target = next();
      if (reducedMotion) return setText(target);
      let count = 0;
      clearInterval(frame);
      frame = setInterval(() => {
        count += 1;
        if (count > SCRAMBLE_FRAMES) {
          clearInterval(frame);
          setText(target);
        } else {
          setText(items[Math.floor(Math.random() * items.length)]);
        }
      }, FRAME_MS);
    };

    const timer = setInterval(tick, INTERVAL_MS);
    return () => {
      clearInterval(timer);
      clearInterval(frame);
    };
  }, [items]);

  return <span className="font-tagline text-caption italic">{text}</span>;
}
