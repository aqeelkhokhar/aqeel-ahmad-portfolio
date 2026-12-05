"use client";

import { useEffect, useRef } from "react";

interface CountUpProps {
  /** Stat value like "20+", "100K+", "2,000+" or "4.9": the number animates,
      any prefix or suffix stays put. */
  value: string;
  durationMs?: number;
}

// The server renders the final value, so the figure is correct without JS and
// for crawlers; the count only runs once the element scrolls into view.
export function CountUp({ value, durationMs = 1600 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const m = /^([^\d]*)(\d[\d,.]*)(.*)$/.exec(value);
    if (!m || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const raw = m[2];
    const target = parseFloat(raw.replace(/,/g, ""));
    const decimals = (raw.split(".")[1] || "").length;
    const comma = raw.includes(",");
    const fmt = (v: number) => {
      const fixed = v.toFixed(decimals);
      return m[1] + (comma ? Number(fixed).toLocaleString("en-US") : fixed) + m[3];
    };

    let raf = 0;
    let started = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;
        started = true;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / durationMs);
          el.textContent = fmt(target * (1 - Math.pow(1 - p, 4)));
          if (p < 1) raf = requestAnimationFrame(tick);
          else el.textContent = value;
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.2 }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = value;
    };
  }, [value, durationMs]);

  return <span ref={ref}>{value}</span>;
}
