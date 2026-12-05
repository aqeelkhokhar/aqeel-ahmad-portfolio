"use client";

import { Award } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { certificates } from "@/data/certificates";
import { proofCards } from "@/data/proof";
import { testimonials } from "@/data/testimonials";
import { openRelease } from "@/lib/ledger";
import { cn } from "@/lib/utils";

const cardClass =
  "group flex min-h-[250px] flex-col gap-3.5 rounded-[14px] border border-border bg-card px-[22px] py-6 text-left transition-[transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-[5px] hover:border-primary hover:shadow-[0_22px_44px_-28px_rgba(22,32,27,0.35)]";

// Verifiable proof (store rating, certification, open source) beside the
// certification list. Client quotes join the grid once data/testimonials.ts
// has real entries; nothing is shown while it is empty.
export function Trust() {
  if (!proofCards.length && !certificates.length) return null;

  return (
    <section id="trust" className="bg-tint">
      <div className="wrap section-y">
        <SectionHeading
          index="05"
          eyebrow="Verified proof and certifications"
          title="Proof you can check."
        />

        <div className="flex flex-wrap items-start gap-7">
          <div className="flex min-w-0 flex-[1.7_1_560px] flex-col gap-4">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {proofCards.map((card, i) => {
                const body = (
                  <>
                    <span className="flex items-center justify-between gap-2.5">
                      <span className="inline-flex items-center gap-2 rounded-[5px] bg-tint px-[9px] py-[5px] font-mono text-[10.5px] font-semibold uppercase leading-none tracking-[0.14em] text-accent-deep">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                        {card.source}
                      </span>
                      <span
                        className="grid h-8 w-8 flex-none place-items-center rounded-full bg-chip text-[15px] text-primary"
                        aria-hidden="true"
                      >
                        ↗
                      </span>
                    </span>
                    <span
                      className={cn(
                        "mt-auto font-heading font-bold tracking-[-0.025em] [overflow-wrap:anywhere]",
                        card.head.length > 26
                          ? "text-[clamp(19px,1.7vw,22px)]"
                          : "text-[clamp(22px,2vw,26px)]",
                        // After the size: tailwind-merge drops an earlier leading.
                        "leading-[1.12]"
                      )}
                    >
                      {card.head}
                    </span>
                    <span className="text-[14.5px] leading-[1.55] text-muted-foreground">
                      {card.text}
                    </span>
                  </>
                );
                return (
                  <Reveal key={card.head} delay={0.09 * i} className="h-full">
                    {card.projectSlug ? (
                      <button
                        type="button"
                        onClick={() => openRelease(card.projectSlug!)}
                        className={cn(cardClass, "h-full w-full")}
                      >
                        {body}
                      </button>
                    ) : (
                      <a
                        href={card.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(cardClass, "h-full")}
                      >
                        {body}
                      </a>
                    )}
                  </Reveal>
                );
              })}
            </div>

            {testimonials.length > 0 && (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {testimonials.map((t, i) => (
                  <Reveal key={t.name} delay={0.09 * i} className="h-full">
                    <figure className="flex h-full min-h-[260px] flex-col gap-[18px] rounded-[14px] border border-border bg-card px-6 py-[26px]">
                      <span
                        aria-hidden="true"
                        className="h-6 font-heading text-[54px] font-bold leading-[0.6] text-accent-light"
                      >
                        “
                      </span>
                      <blockquote className="flex-1 font-heading text-[17px] font-medium leading-[1.55]">
                        {t.quote}
                      </blockquote>
                      <figcaption className="flex flex-col gap-0.5 border-t border-border pt-4">
                        <span className="text-[14.5px] font-semibold leading-[1.3]">{t.name}</span>
                        <span className="font-mono text-[10.5px] font-medium uppercase leading-[1.4] tracking-[0.12em] text-muted-foreground">
                          {t.role}
                          {t.company ? ` · ${t.company}` : ""}
                        </span>
                      </figcaption>
                    </figure>
                  </Reveal>
                ))}
              </div>
            )}
          </div>

          {certificates.length > 0 && (
            <Reveal
              variant="side"
              delay={0.12}
              className="min-w-0 flex-[1_1_320px] rounded-[14px] bg-deep px-[26px] py-7 text-deep-fg"
            >
              <span className="label-mono mb-2.5 block text-accent-light">Certifications</span>
              {certificates.map((c) => {
                const row = (
                  <>
                    <span className="grid h-9 w-9 flex-none place-items-center rounded-[9px] bg-deep-2 text-accent-light">
                      <Award className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col gap-1">
                      <span className="font-heading text-[16.5px] font-semibold leading-[1.3] tracking-[-0.01em]">
                        {c.name}
                      </span>
                      <span className="font-mono text-[11px] font-medium uppercase leading-[1.4] tracking-[0.1em] text-deep-muted">
                        {c.issuer} · {c.date}
                      </span>
                    </span>
                  </>
                );
                const rowClass = "flex items-start gap-3.5 border-t border-deep-line py-4";
                return c.credentialUrl ? (
                  <a
                    key={c.name}
                    href={c.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(rowClass, "transition-[padding] duration-300 hover:pl-1.5")}
                  >
                    {row}
                    <span className="flex-none text-base text-accent-light" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                ) : (
                  <div key={c.name} className={rowClass}>
                    {row}
                  </div>
                );
              })}
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
