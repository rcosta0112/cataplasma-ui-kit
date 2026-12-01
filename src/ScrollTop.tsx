"use client";

import { useEffect, useState } from "react";
import { cx } from "./lib/cx";
import { IconButton } from "./IconButton";

/** Back-to-top button (.scroll-top): below 1280px, appears after scrolling one viewport. */
export function ScrollTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <IconButton
      icon="arrow-up"
      label="Back to top"
      onClick={() => window.scrollTo({ top: 0 })}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={cx(
        "fixed right-lg bottom-4xl z-10 transition-[opacity,translate] duration-200 lg:hidden",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4xl opacity-0",
      )}
    />
  );
}
