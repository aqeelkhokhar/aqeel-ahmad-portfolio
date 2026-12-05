"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ExternalLink, Github } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ProductMock, type MockConfig } from "@/components/work/Mocks";
import { useBooking } from "@/components/BookingProvider";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { featuredSlugs, projects, releaseId, releaseType } from "@/data/projects";
import type { Project } from "@/data/types";
import {
  LEDGER_FILTER_EVENT,
  LEDGER_OPEN_EVENT,
  type LedgerFilter,
} from "@/lib/ledger";
import { cn, renderBoldHeading } from "@/lib/utils";

// Which abstract mock each featured release shows. Mobile releases fall back
// to a phone, everything else to a browser window.
const MOCKS: Record<string, MockConfig> = {
  "hospital-patient-app": { kind: "phone", top: "card", block: "accent" },
  "fintech-gifting-app": { kind: "phone", top: "card", block: "deep" },
  "consumer-vpn-app": { kind: "phone", top: "ring" },
  "healthcare-provider-app": { kind: "phone", top: "calendar" },
  "clinics-patient-portal": { kind: "web", hero: "split" },
  "gulf-industrial-website": { kind: "web", hero: "dark" },
};

const all = projects.map((p, index) => ({
  ...p,
  index,
  id: releaseId(index),
  type: releaseType(p),
  isFeatured: featuredSlugs.includes(p.slug),
}));
type Release = (typeof all)[number];

const featured = featuredSlugs
  .map((slug) => all.find((p) => p.slug === slug))
  .filter((p): p is Release => Boolean(p));

const FILTERS: Array<{ label: LedgerFilter; test: (p: Release) => boolean }> = [
  { label: "All", test: () => true },
  { label: "Featured", test: (p) => p.isFeatured },
  { label: "Mobile", test: (p) => p.type === "Mobile" },
  { label: "Web", test: (p) => p.type === "Web" },
  { label: "Open source", test: (p) => p.type === "Open source" },
];

// Collapsed ledger length: 8 rows from md up, 4 on phones.
const LIMIT_WIDE = 8;
const LIMIT_PHONE = 4;

const mockFor = (p: Release): MockConfig =>
  MOCKS[p.slug] ??
  (p.type === "Web" ? { kind: "web", hero: "split" } : { kind: "phone", top: "card" });

function Bullet({ text }: { text: string }) {
  const bold = renderBoldHeading(text);
  return (
    <span>
      {bold ? (
        <>
          <strong className="font-semibold text-foreground">{bold.heading}:</strong> {bold.body}
        </>
      ) : (
        text
      )}
    </span>
  );
}

function FeaturedCard({ p, onOpen }: { p: Release; onOpen: () => void }) {
  return (
    <button
      type="button"
      data-feat
      onClick={onOpen}
      className="group flex shrink-0 basis-[84%] snap-start flex-col overflow-hidden rounded-2xl border border-border bg-card text-left transition-[transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1.5 hover:border-primary hover:shadow-[0_24px_48px_-28px_rgba(22,32,27,0.35)] md:basis-auto"
    >
      <div className="relative grid aspect-[16/11] w-full place-items-center overflow-hidden border-b border-border bg-tint">
        <div className="dot-field absolute inset-0" aria-hidden="true" />
        {p.image ? (
          <div
            role="img"
            aria-label={p.title}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url("${p.image}")` }}
          />
        ) : (
          <div className="contents" aria-hidden="true">
            <ProductMock config={mockFor(p)} />
          </div>
        )}
        <span className="absolute left-3.5 top-3.5 rounded border border-border bg-card px-[9px] py-[5px] font-mono text-[11px] font-semibold uppercase leading-none tracking-[0.12em]">
          {p.type}
        </span>
        <span className="absolute right-3.5 top-3.5 font-mono text-[11.5px] font-semibold leading-none tracking-[0.06em] text-primary">
          {p.id} <span className="text-amber">★</span>
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 px-[22px] pb-5 pt-[22px]">
        <span className="font-heading text-[22px] font-semibold leading-[1.15] tracking-[-0.02em]">
          {p.title}
        </span>
        <span className="line-clamp-2 text-[15px] leading-[1.55] text-muted-foreground">
          {p.description}
        </span>
        <div className="flex items-start gap-2.5 rounded-[10px] bg-tint px-3.5 py-3">
          <span className="flex-none font-mono text-[11px] font-semibold uppercase leading-[1.6] tracking-[0.14em] text-accent-deep">
            Result
          </span>
          <span className="text-sm font-semibold leading-[1.45]">
            {p.result ?? p.impacts[0]}
          </span>
        </div>
        <div className="mt-auto flex items-center justify-between gap-2.5 pt-1.5">
          <span className="flex flex-wrap gap-1.5">
            {p.technologies.slice(0, 3).map((t) => (
              <span
                key={t}
                className="rounded-[5px] bg-chip px-[9px] py-[5px] font-mono text-[11.5px] font-medium leading-[1.2] text-ink2"
              >
                {t}
              </span>
            ))}
          </span>
          <span className="flex-none text-lg text-primary" aria-hidden="true">
            ↗
          </span>
        </div>
      </div>
    </button>
  );
}

export function Projects() {
  const booking = useBooking();
  const [filter, setFilter] = useState<LedgerFilter>("All");
  const [expanded, setExpanded] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [featIdx, setFeatIdx] = useState(0);
  const featRef = useRef<HTMLDivElement>(null);
  const ledgerRef = useRef<HTMLDivElement>(null);

  const pickFilter = useCallback((f: LedgerFilter) => {
    setFilter(f);
    setExpanded(false);
  }, []);

  // Other sections drive the ledger through window events (see lib/ledger).
  useEffect(() => {
    const onFilter = (e: Event) => {
      pickFilter((e as CustomEvent<LedgerFilter>).detail);
      const el = ledgerRef.current;
      if (!el) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - 84,
        behavior: reduced ? "auto" : "smooth",
      });
    };
    const onOpen = (e: Event) => {
      const i = all.findIndex((p) => p.slug === (e as CustomEvent<string>).detail);
      if (i >= 0) setOpenIndex(i);
    };
    window.addEventListener(LEDGER_FILTER_EVENT, onFilter);
    window.addEventListener(LEDGER_OPEN_EVENT, onOpen);
    return () => {
      window.removeEventListener(LEDGER_FILTER_EVENT, onFilter);
      window.removeEventListener(LEDGER_OPEN_EVENT, onOpen);
    };
  }, [pickFilter]);

  const step = useCallback(
    (d: number) => setOpenIndex((i) => (i === null ? i : (i + d + all.length) % all.length)),
    []
  );

  // Arrow keys page through case studies while the dialog is open.
  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex, step]);

  const cardStep = () => {
    const el = featRef.current;
    const card = el?.querySelector<HTMLElement>("[data-feat]");
    return el && card ? { el, width: card.getBoundingClientRect().width + 14 } : null;
  };

  const filtered = all.filter(FILTERS.find((f) => f.label === filter)!.test);
  const open = openIndex === null ? null : all[openIndex];
  const prev = open ? all[(open.index - 1 + all.length) % all.length] : null;
  const next = open ? all[(open.index + 1) % all.length] : null;

  return (
    <section id="releases" className="scroll-mt-16">
      <div className="wrap section-y">
        <SectionHeading
          index="01"
          eyebrow={`Selected work · ${projects.length} releases since 2020`}
          title="Every release, on record."
          description="Real products in production, with client names withheld where contracts require it. Open any entry for the full case study."
          className="mb-[clamp(40px,5vw,56px)]"
        />

        {/* Featured: a swipe row on phones, a grid from md up. */}
        <Reveal>
          <div
            ref={featRef}
            onScroll={() => {
              const s = cardStep();
              if (s) setFeatIdx(Math.round(s.el.scrollLeft / s.width));
            }}
            className="scrollbar-none -mx-[clamp(16px,4vw,48px)] flex snap-x snap-mandatory scroll-px-[clamp(16px,4vw,48px)] gap-3.5 overflow-x-auto px-[clamp(16px,4vw,48px)] pb-2 pt-1.5 md:mx-0 md:grid md:snap-none md:grid-cols-[repeat(auto-fill,minmax(330px,1fr))] md:gap-5 md:overflow-visible md:p-0"
          >
            {featured.map((p) => (
              <FeaturedCard key={p.slug} p={p} onOpen={() => setOpenIndex(p.index)} />
            ))}
          </div>
        </Reveal>

        <div
          role="tablist"
          aria-label="Featured work position"
          className="mt-1 flex justify-center md:hidden"
        >
          {featured.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              role="tab"
              aria-selected={i === featIdx}
              aria-label={`Show card ${i + 1}`}
              onClick={() => {
                const s = cardStep();
                if (s) s.el.scrollTo({ left: i * s.width, behavior: "smooth" });
              }}
              className="flex h-11 min-w-6 items-center justify-center px-[3px]"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "block h-1.5 rounded-sm transition-[width,background-color] duration-300",
                  i === featIdx ? "w-5 bg-primary" : "w-1.5 bg-border"
                )}
              />
            </button>
          ))}
        </div>

        {/* Ledger */}
        <div
          id="ledger"
          ref={ledgerRef}
          className="mb-3.5 mt-[clamp(64px,8vw,96px)] flex scroll-mt-[84px] flex-wrap items-end justify-between gap-4"
        >
          <div className="flex flex-col gap-1.5">
            <span className="label-mono text-muted-foreground">Release ledger</span>
            <h3 className="font-heading text-[clamp(26px,2.6vw,34px)] font-semibold leading-[1.1] tracking-[-0.025em]">
              All {projects.length} releases
            </h3>
          </div>
          <div
            role="tablist"
            aria-label="Filter releases"
            className="inline-flex max-w-full flex-wrap gap-1 rounded-[10px] border border-border bg-card p-1"
          >
            {FILTERS.map((f) => {
              const on = f.label === filter;
              return (
                <button
                  key={f.label}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => pickFilter(f.label)}
                  className={cn(
                    "inline-flex min-h-11 items-center gap-2 rounded-[7px] px-[13px] py-[9px] text-sm md:min-h-0 font-semibold leading-none transition-colors duration-300",
                    on
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {f.label}
                  <span className="font-mono text-[11px] font-medium opacity-90">
                    {all.filter(f.test).length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="border-t border-border">
          {filtered.map((p, i) => (
            <button
              // Keyed by filter so rows replay their entrance on every change.
              key={`${filter}-${p.slug}`}
              type="button"
              onClick={() => setOpenIndex(p.index)}
              style={{ animationDelay: `${Math.min(i, 8) * 45}ms` }}
              className={cn(
                "reveal-up group grid w-full grid-cols-1 items-start gap-x-10 gap-y-2.5 border-b border-border px-[clamp(8px,2vw,20px)] py-[26px] text-left transition-[background-color,box-shadow] duration-300 hover:bg-card hover:shadow-[inset_3px_0_0_hsl(var(--primary))] md:grid-cols-[150px_minmax(0,1fr)_200px]",
                !expanded && i >= LIMIT_WIDE && "hidden",
                !expanded && i >= LIMIT_PHONE && i < LIMIT_WIDE && "max-md:hidden"
              )}
            >
              <span className="flex flex-col gap-1.5">
                <span
                  className={cn(
                    "font-mono text-[12.5px] font-semibold leading-none tracking-[0.06em]",
                    p.isFeatured ? "text-primary" : "text-muted-foreground"
                  )}
                >
                  {p.id} {p.isFeatured && <span className="text-amber">★</span>}
                </span>
                <span className="font-mono text-[11.5px] leading-[1.4] text-muted-foreground">
                  {p.period}
                </span>
              </span>

              <span className="flex min-w-0 flex-col gap-2">
                <span className="font-heading text-[clamp(20px,2vw,25px)] font-semibold leading-[1.15] tracking-[-0.02em]">
                  {p.title}
                </span>
                <span className="font-mono text-[11px] font-medium uppercase leading-[1.4] tracking-[0.14em] text-muted-foreground">
                  {p.role} · {p.company}
                </span>
                <span className="max-w-[70ch] text-[15.5px] leading-[1.6] text-muted-foreground">
                  {p.description}
                </span>
              </span>

              <span className="flex items-center justify-between gap-2.5 md:flex-col md:items-end md:justify-start">
                <span className="rounded border border-border px-[9px] py-[5px] font-mono text-[11px] font-medium uppercase leading-none tracking-[0.14em]">
                  {p.type}
                </span>
                <span className="hidden text-right font-mono text-[11.5px] leading-[1.5] text-muted-foreground md:block">
                  {p.technologies.slice(0, 3).join(" · ")}
                </span>
                <span className="text-xl leading-none text-primary" aria-hidden="true">
                  ↗
                </span>
              </span>
            </button>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
        {!expanded && filtered.length > LIMIT_PHONE && (
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className={cn(
              "inline-flex items-center gap-3 rounded-lg border border-border px-[22px] py-4 text-[15px] font-semibold leading-none transition-colors hover:border-foreground hover:bg-card",
              filtered.length <= LIMIT_WIDE && "md:hidden"
            )}
          >
            Show all {filtered.length} releases
            <span className="text-primary" aria-hidden="true">
              ↓
            </span>
          </button>
        )}
          <Link
            href="/work"
            className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-accent-deep transition-colors hover:text-foreground"
          >
            Browse all case studies
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpenIndex(null)}>
        <DialogContent
          aria-describedby={undefined}
          className="max-h-[90svh] max-w-[840px] gap-0 overflow-hidden overflow-y-auto p-0 max-sm:w-[calc(100%-24px)] max-sm:rounded-2xl">
          {open && prev && next && (
            <ReleaseDialogBody
              key={open.slug}
              open={open}
              prevId={prev.id}
              nextId={next.id}
              onPrev={() => step(-1)}
              onNext={() => step(1)}
              onBook={booking.open}
            />
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function ReleaseDialogBody({
  open,
  prevId,
  nextId,
  onPrev,
  onNext,
  onBook,
}: {
  open: Release;
  prevId: string;
  nextId: string;
  onPrev: () => void;
  onNext: () => void;
  onBook: () => void;
}) {
  const links: Array<{ href: string; label: string; icon: typeof Github }> = [
    ...(open.liveUrl ? [{ href: open.liveUrl, label: "View project", icon: ExternalLink }] : []),
    ...(open.githubUrl ? [{ href: open.githubUrl, label: "View code", icon: Github }] : []),
  ];
  const navBtn =
    "rounded-lg border border-border px-4 py-3 font-mono text-xs font-semibold leading-none tracking-[0.1em] transition-colors hover:border-foreground";

  return (
    <>
      <div className="h-1 bg-primary" aria-hidden="true" />
      <div className="label-mono flex min-h-[64px] flex-wrap items-center gap-x-4 gap-y-1 border-b border-border py-3.5 pl-[clamp(18px,3vw,28px)] pr-16 text-muted-foreground">
        <span className="font-semibold text-primary">{open.id}</span>
        <span>{open.period}</span>
        <span>{open.type}</span>
      </div>

      <div className="flex flex-col gap-[26px] px-[clamp(18px,4vw,40px)] pb-8 pt-[clamp(22px,4vw,40px)]">
        <div className="reveal-up flex flex-col gap-2.5">
          <DialogTitle className="text-[clamp(28px,4vw,46px)] font-semibold leading-[1.04] tracking-[-0.035em]">
            {open.title}
          </DialogTitle>
          <span className="font-mono text-[11.5px] font-medium uppercase leading-[1.4] tracking-[0.14em] text-muted-foreground">
            {open.role} · {open.company}
          </span>
        </div>

        <p className="reveal-up text-lg leading-[1.65]" style={{ animationDelay: "80ms" }}>
          {open.description}
        </p>

        {open.highlights.length > 0 && (
          <div className="reveal-up flex flex-col" style={{ animationDelay: "140ms" }}>
            <span className="label-mono mb-2 flex items-center gap-2.5 text-muted-foreground">
              <span className="h-1.5 w-1.5 bg-primary" aria-hidden="true" />
              Highlights
            </span>
            {open.highlights.map((h) => (
              <div
                key={h}
                className="flex items-start gap-3.5 border-t border-border py-3 text-[15.5px] leading-[1.6] text-muted-foreground"
              >
                <span className="mt-2.5 h-1.5 w-1.5 flex-none bg-primary" aria-hidden="true" />
                <Bullet text={h} />
              </div>
            ))}
          </div>
        )}

        {open.impacts.length > 0 && (
          <div
            className="reveal-up flex flex-col gap-2.5 rounded-xl bg-primary px-6 py-[22px] text-primary-foreground"
            style={{ animationDelay: "200ms" }}
          >
            <span className="font-mono text-[11px] font-semibold uppercase leading-[1.4] tracking-[0.18em]">
              Impact
            </span>
            {open.impacts.map((imp) => (
              <span key={imp} className="font-heading text-[17px] font-semibold leading-[1.45]">
                {imp}
              </span>
            ))}
          </div>
        )}

        <div className="reveal-up flex flex-wrap gap-2" style={{ animationDelay: "240ms" }}>
          {open.technologies.map((t) => (
            <span
              key={t}
              className="rounded-md border border-border bg-chip px-[11px] py-1.5 font-mono text-xs font-medium leading-[1.2]"
            >
              {t}
            </span>
          ))}
        </div>

        <Link
          href={`/work/${open.slug}`}
          className="inline-flex min-h-11 items-center gap-2 self-start text-[15px] font-semibold text-accent-deep transition-colors hover:text-foreground"
        >
          Open the full case study page
          <span aria-hidden="true">→</span>
        </Link>

        {links.length > 0 && (
          <div className="flex flex-wrap gap-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-3 text-sm font-semibold leading-none transition-colors hover:border-foreground"
              >
                <l.icon className="h-4 w-4" aria-hidden="true" />
                {l.label}
              </a>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-[22px]">
          <button type="button" onClick={onPrev} className={navBtn} aria-label={`Previous release, ${prevId}`}>
            ← {prevId}
          </button>
          <button
            type="button"
            onClick={onBook}
            className="rounded-lg bg-primary px-[18px] py-[13px] text-[15px] font-semibold leading-none text-primary-foreground transition-colors hover:bg-foreground"
          >
            Build something like this ↗
          </button>
          <button type="button" onClick={onNext} className={navBtn} aria-label={`Next release, ${nextId}`}>
            {nextId} →
          </button>
        </div>
      </div>
    </>
  );
}
