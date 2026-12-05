import type { CSSProperties } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { processSteps } from "@/data/process";
import { cn } from "@/lib/utils";

const delay = (ms: number) => ({ "--gr-delay": `${ms}ms` }) as CSSProperties;

export function Process() {
  if (!processSteps.length) return null;

  return (
    <section id="process" className="scroll-mt-16">
      <div className="wrap section-y">
        <SectionHeading
          index="03"
          eyebrow={`How it works · ${processSteps.length} steps`}
          title="From first call to store release."
        />

        <ol className="grid gap-x-7 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => (
            <Reveal as="li" variant="group" key={step.title} className="flex min-w-0 flex-col gap-4">
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    "gr-stamp grid h-12 w-12 flex-none place-items-center rounded-xl font-mono text-[15px] font-semibold leading-none",
                    i === 0
                      ? "bg-primary text-primary-foreground"
                      : "border border-border bg-card text-foreground"
                  )}
                  style={delay(i * 140)}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="relative h-px flex-1 overflow-hidden bg-border" aria-hidden="true">
                  <span className="gr-rule absolute inset-0 bg-primary" style={{ animationDelay: `${200 + i * 140}ms` }} />
                </span>
              </div>
              <div className="gr-fade flex flex-col gap-2" style={delay(i * 140)}>
                <span className="font-mono text-[11px] font-medium uppercase leading-[1.4] tracking-[0.16em] text-accent-deep">
                  {step.duration}
                </span>
                <h3 className="font-heading text-[23px] font-semibold leading-[1.15] tracking-[-0.02em]">
                  {step.title}
                </h3>
                <p className="text-[15.5px] leading-[1.62] text-muted-foreground">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
