"use client";

import { useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { faq } from "@/data/faq";
import { cn } from "@/lib/utils";

// One-at-a-time accordion; the open item turns dark. Every answer stays in
// the DOM (collapsed, not unmounted) so the copy is indexable, and the same
// data feeds the FAQPage JSON-LD.
export function Faq() {
  const [openIndex, setOpenIndex] = useState(0);
  if (!faq.length) return null;

  return (
    <section id="faq" className="scroll-mt-16 bg-tint">
      <div className="wrap section-y grid items-start gap-x-[clamp(40px,6vw,96px)] gap-y-10 lg:grid-cols-2">
        <Reveal variant="group" className="lg:sticky lg:top-[110px]">
          <div className="gr-rule h-px w-full bg-border" aria-hidden="true" />
          <div className="flex flex-col gap-[18px] pt-7">
            <span className="label-mono inline-flex items-center gap-2.5 text-[11.5px] text-muted-foreground">
              <span className="gr-stamp h-2 w-2 flex-none bg-primary" aria-hidden="true" />
              <span className="gr-fade">09 · FAQ · {faq.length} questions</span>
            </span>
            <h2 className="overflow-hidden font-heading text-[clamp(38px,5vw,68px)] font-semibold leading-[1.02] tracking-[-0.035em]">
              <span className="gr-line block pb-[0.08em]">Answers before you ask.</span>
            </h2>
            <p className="gr-fade max-w-[36ch] text-lg leading-[1.6] text-muted-foreground">
              The questions hiring teams and founders raise most often on the first call.
            </p>
          </div>
        </Reveal>

        <div className="flex min-w-0 flex-col gap-2.5">
          {faq.map((item, i) => {
            const open = openIndex === i;
            const panelId = `faq-panel-${i}`;
            return (
              <Reveal
                key={item.question}
                delay={Math.min(i, 6) * 0.05}
                className={cn(
                  "rounded-xl border transition-colors duration-300",
                  open ? "border-deep bg-deep text-deep-fg" : "border-border bg-card"
                )}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? -1 : i)}
                    className="flex w-full items-center gap-3.5 px-[22px] py-5 text-left"
                  >
                    <span
                      className={cn(
                        "flex-none font-mono text-xs font-semibold leading-none",
                        open ? "text-accent-light" : "text-primary"
                      )}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1 font-heading text-[clamp(16.5px,1.5vw,19.5px)] font-semibold leading-[1.35] tracking-[-0.01em]">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "grid h-8 w-8 flex-none place-items-center rounded-full text-xl font-medium leading-none text-deep transition-[transform,background-color] duration-300",
                        open ? "rotate-45 bg-accent-light" : "bg-tint"
                      )}
                    >
                      +
                    </span>
                  </button>
                </h3>
                <div id={panelId} className="collapse-grid" data-open={open}>
                  <div>
                    <p
                      className={cn(
                        "pb-[22px] pl-12 pr-[22px] text-base leading-[1.7]",
                        open ? "text-deep-muted" : "text-muted-foreground"
                      )}
                    >
                      {item.answer}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
