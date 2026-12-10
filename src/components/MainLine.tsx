"use client";

import { useEffect, useRef } from "react";

/**
 * The journey's main line. It draws itself in step with scrolling, measured
 * against its parent element. The only script the journey needs for this.
 */
export function MainLine({ left }: { left: number }) {
  const line = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = line.current;
    const wrap = el?.parentElement;
    if (!el || !wrap) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = wrap.getBoundingClientRect();
      const drawn = Math.min(1, Math.max(0, (window.innerHeight * 0.65 - r.top) / r.height));
      el.style.setProperty("--drawn", drawn.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={line} className="mainline absolute bottom-6 top-6 w-[2px]" style={{ left: left - 1 }} aria-hidden="true" />;
}
