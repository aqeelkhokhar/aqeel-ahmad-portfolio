"use client";

import { useEffect, useRef } from "react";

// Vertical rail whose green fill tracks scroll progress through its parent.
// Purely decorative: the rail renders full-length grey without JS.
export function TimelineFill() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fill = ref.current;
    const host = fill?.parentElement;
    if (!fill || !host) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = host.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - r.top) / r.height));
      fill.style.transform = `scaleY(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <div aria-hidden="true" className="absolute bottom-2.5 left-[7px] top-2.5 w-0.5 bg-border" />
      <div
        ref={ref}
        aria-hidden="true"
        className="absolute bottom-2.5 left-[7px] top-2.5 w-0.5 origin-top scale-y-0 bg-primary"
      />
    </>
  );
}
