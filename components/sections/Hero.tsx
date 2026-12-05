"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Download } from "lucide-react";
import { Magnetic } from "@/components/motion/Magnetic";
import { TiltCard } from "@/components/motion/TiltCard";
import { CountUp } from "@/components/motion/CountUp";
import { useBooking } from "@/components/BookingProvider";
import { personalInfo } from "@/data/personal";
import { stats } from "@/data/stats";
import { socialLinks } from "@/data/social";
import { projects } from "@/data/projects";
import { tracks } from "@/data/tracks";
import { cn } from "@/lib/utils";

// Static "barcode" strip for the manifest card footer: widths in px.
const BARCODE = [3, 1, 2, 1, 4, 2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 1, 2];

type TrackKey = "mobile" | "frontend";

// The hero speaks to one buyer at a time: the switch swaps the headline, the
// intro, the CV and the manifest between the mobile and the frontend hire.
const TRACK_VIEW: Record<
  TrackKey,
  { label: string; lines: string[]; intro: string; role: string; stack: string; cvLabel: string }
> = {
  mobile: {
    label: "Mobile",
    lines: personalInfo.heroHeadline,
    intro: personalInfo.heroIntro,
    role: "Sr. Mobile & Full-Stack",
    stack: "React Native · Flutter · Next.js",
    cvLabel: "Download CV",
  },
  frontend: {
    label: "Frontend",
    lines: ["Frontends, dashboards", "and CMS platforms", "teams rely on"],
    intro: tracks.frontend.intro,
    role: "Sr. Frontend & Full-Stack",
    stack: "React · Next.js · TypeScript",
    cvLabel: "Download frontend CV",
  },
};

export function Hero() {
  const booking = useBooking();
  const [track, setTrack] = useState<TrackKey>("mobile");
  const view = TRACK_VIEW[track];

  const manifest = [
    { k: "Role", v: view.role },
    { k: "Stack", v: view.stack },
    { k: "Base", v: `${personalInfo.location} · GMT+5` },
    { k: "Shipped", v: `${projects.length} releases · 3 stores` },
  ];

  return (
    <section id="home" className="relative overflow-hidden border-b border-border">
      <div className="hero-grid absolute inset-0" aria-hidden="true" />

      <div className="wrap relative pb-[clamp(40px,5vw,64px)] pt-[clamp(36px,5vw,72px)]">
        <div className="grid items-center gap-[clamp(40px,5vw,72px)] lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          {/* CSS-only entrance (reveal-*) so the hero paints and animates
              before the JS bundle hydrates. */}
          <div className="flex min-w-0 flex-col items-start">
            <div className="reveal-up flex flex-wrap items-center gap-x-5 gap-y-3">
              <span className="label-mono inline-flex items-center gap-2.5 text-[11.5px] text-muted-foreground">
                <span className="relative flex h-2 w-2 flex-none" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
                {personalInfo.availability}
              </span>

              <div
                role="radiogroup"
                aria-label="Hiring for"
                className="inline-flex rounded-lg border border-border bg-card p-[3px]"
              >
                {(Object.keys(TRACK_VIEW) as TrackKey[]).map((k) => (
                  <button
                    key={k}
                    type="button"
                    role="radio"
                    aria-checked={track === k}
                    onClick={() => setTrack(k)}
                    className={cn(
                      "rounded-md px-3 py-1.5 font-mono text-[11px] font-semibold uppercase leading-[1.3] tracking-[0.14em] transition-colors duration-300",
                      track === k
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {TRACK_VIEW[k].label}
                  </button>
                ))}
              </div>
            </div>

            <h1
              className={cn(
                "mt-6 font-heading font-bold tracking-[-0.045em]",
                track === "mobile"
                  ? "text-[clamp(46px,6.2vw,92px)]"
                  : "text-[clamp(38px,4.6vw,68px)]",
                // After the size on purpose: tailwind-merge drops a leading
                // class that comes before a font-size class.
                "leading-[0.95]"
              )}
            >
              {/* Crawler/screen-reader text: the visual headline is a slogan,
                  so the indexable h1 content carries name + target roles. */}
              <span className="sr-only">
                {personalInfo.name}, Senior Mobile Engineer: React Native, Flutter, native iOS and
                Android, and full stack web developer.
              </span>
              {view.lines.map((line, i) => (
                <span key={`${track}-${line}`} className="block overflow-hidden pb-[0.06em] lg:whitespace-nowrap">
                  <span
                    className="reveal-line block"
                    style={{ animationDelay: `${120 + i * 100}ms` }}
                  >
                    {line}
                    {i === view.lines.length - 1 && <span className="text-primary">.</span>}
                  </span>
                </span>
              ))}
            </h1>

            <p
              key={`${track}-intro`}
              className="reveal-up mt-[22px] max-w-[58ch] text-[clamp(16.5px,1.2vw,18.5px)] leading-[1.62] text-muted-foreground"
              style={{ animationDelay: "280ms" }}
            >
              {view.intro}
            </p>

            <div className="reveal-up mt-7 flex flex-wrap gap-3" style={{ animationDelay: "360ms" }}>
              <Magnetic strength={0.22}>
                <button
                  type="button"
                  onClick={booking.open}
                  className="inline-flex items-center gap-2.5 rounded-lg bg-primary px-[22px] py-4 text-base font-semibold leading-none text-primary-foreground transition-colors hover:bg-foreground"
                >
                  Book a discovery call
                  <ArrowUpRight className="h-[17px] w-[17px]" strokeWidth={2.2} aria-hidden="true" />
                </button>
              </Magnetic>
              <a
                href={tracks[track].cvHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-lg border border-border bg-card px-[22px] py-[15px] text-base font-semibold leading-none transition-colors hover:border-foreground hover:bg-chip"
              >
                <Download className="h-[17px] w-[17px]" aria-hidden="true" />
                {view.cvLabel}
              </a>
            </div>

            <div
              className="reveal-up mt-6 flex flex-wrap gap-x-6 gap-y-2.5"
              style={{ animationDelay: "440ms" }}
            >
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="label-mono inline-flex items-center gap-1.5 text-[11.5px] text-muted-foreground transition-colors hover:text-primary"
                >
                  {s.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>

          {/* Signature element: the release manifest. It "prints" in (rows
              cascade, barcode bars rise) and a scan line sweeps the photo on
              hover. */}
          <div
            className="reveal-scale w-full max-w-[380px] justify-self-center"
            style={{ animationDelay: "220ms" }}
          >
            <TiltCard max={4}>
              <div className="manifest-card relative overflow-hidden rounded-xl border border-border bg-card shadow-[0_30px_60px_-30px_rgba(22,32,27,0.18)]">
                <div className="label-mono flex items-center justify-between border-b border-border px-5 py-3">
                  <span className="text-muted-foreground">Release manifest</span>
                  <span className="text-primary">AA-2026</span>
                </div>

                <div className="relative aspect-[4/3.2] overflow-hidden border-b border-border">
                  <Image
                    src={personalInfo.profileImage}
                    alt={`${personalInfo.name}, Senior Mobile Engineer and Full Stack Developer`}
                    fill
                    sizes="(min-width: 1024px) 380px, 100vw"
                    className="object-cover object-[center_20%]"
                    priority
                  />
                  <span className="scan-line" aria-hidden="true" />
                </div>

                <dl className="px-5">
                  <div
                    className="reveal-up flex items-baseline justify-between gap-4 py-2.5"
                    style={{ animationDelay: "420ms" }}
                  >
                    <dt className="label-mono flex-none text-[10.5px] text-muted-foreground">
                      Engineer
                    </dt>
                    <dd className="text-right font-heading text-base font-semibold leading-[1.3]">
                      {personalInfo.name}
                    </dd>
                  </div>
                  {manifest.map((row, i) => (
                    <div
                      key={row.k}
                      className="reveal-up flex items-baseline justify-between gap-4 border-t border-border py-2.5"
                      style={{ animationDelay: `${490 + i * 70}ms` }}
                    >
                      <dt className="label-mono flex-none text-[10.5px] text-muted-foreground">
                        {row.k}
                      </dt>
                      <dd className="text-right text-sm leading-[1.4]">{row.v}</dd>
                    </div>
                  ))}
                  <div
                    className="reveal-up flex items-baseline justify-between gap-4 border-t border-border py-2.5"
                    style={{ animationDelay: `${490 + manifest.length * 70}ms` }}
                  >
                    <dt className="label-mono flex-none text-[10.5px] text-muted-foreground">
                      Status
                    </dt>
                    <dd className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold leading-[1.4] text-primary">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                      Open for contracts
                    </dd>
                  </div>
                </dl>

                <div className="flex items-end justify-between border-t border-border px-5 py-3">
                  <div className="flex h-5 items-end gap-[2px]" aria-hidden="true">
                    {BARCODE.map((w, i) => (
                      <span
                        key={i}
                        className="bar-rise inline-block h-full bg-foreground/60"
                        style={{ width: `${w}px`, animationDelay: `${820 + i * 28}ms` }}
                      />
                    ))}
                  </div>
                  <span className="label-mono text-[10.5px] text-muted-foreground">
                    Est. 2020 · LHE
                  </span>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>

        {/* Proof strip */}
        <div className="mt-[clamp(40px,5vw,64px)] grid grid-cols-2 gap-x-6 gap-y-7 border-t border-border pt-7 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className="reveal-up flex min-w-0 flex-col gap-2"
              style={{ animationDelay: `${500 + i * 90}ms` }}
            >
              <span className="font-heading text-[clamp(36px,3.8vw,52px)] font-bold leading-none tracking-[-0.04em]">
                <CountUp value={s.value} />
              </span>
              <span className="max-w-[28ch] font-mono text-[11px] font-medium uppercase leading-[1.5] tracking-[0.14em] text-muted-foreground">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
