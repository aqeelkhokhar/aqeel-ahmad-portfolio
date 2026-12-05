import { GraduationCap } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { TimelineFill } from "@/components/motion/TimelineFill";
import { Disclosure } from "@/components/Disclosure";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { cn, renderBoldHeading } from "@/lib/utils";

// Bullets shown before the "Show N more" disclosure on each role.
const LEAD_BULLETS = 2;

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((b) => {
        const bold = renderBoldHeading(b);
        return (
          <li key={b} className="flex items-start gap-3.5 text-[15.5px] leading-[1.62] text-ink2">
            <span className="mt-2.5 h-1.5 w-1.5 flex-none bg-primary" aria-hidden="true" />
            <span>
              {bold ? (
                <>
                  <strong className="font-bold text-foreground">{bold.heading}:</strong> {bold.body}
                </>
              ) : (
                b
              )}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

// Changelog: a timeline rail on the left, one card per role. Each card leads
// with its first bullets and keeps the rest behind a disclosure.
export function Experience() {
  return (
    <section id="changelog" className="scroll-mt-16">
      <div className="wrap section-y">
        <SectionHeading
          index="08"
          eyebrow="Changelog · 2020 to present"
          title="Associate to team lead, one release at a time."
          description="Every role, and what actually shipped during it."
        />

        <div className="relative pl-[clamp(32px,4vw,56px)]">
          <TimelineFill />
          {experience.map((job) => {
            const rest = job.bullets.slice(LEAD_BULLETS);
            return (
              <article
                key={`${job.title}-${job.period}`}
                className="relative flex flex-wrap gap-x-[clamp(32px,5vw,72px)] gap-y-3.5 pb-11 pt-2"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute left-[calc(-1*clamp(32px,4vw,56px))] top-2 h-4 w-4 rounded-[3px] border-[3px] border-background",
                    job.current
                      ? "bg-primary shadow-[0_0_0_1px_hsl(var(--primary))]"
                      : "bg-foreground shadow-[0_0_0_1px_hsl(var(--foreground))]"
                  )}
                />
                <Reveal className="flex flex-[0_1_230px] flex-col gap-2">
                  <span className="font-mono text-[13px] font-semibold leading-[1.4]">
                    {job.period}
                  </span>
                  <span className="font-mono text-xs leading-[1.5] text-muted-foreground">
                    {job.location} · {job.type}
                  </span>
                  {job.current && (
                    <span className="mt-1 inline-flex items-center gap-2 self-start rounded bg-deep px-2.5 py-[5px] font-mono text-[11px] font-semibold uppercase leading-none tracking-[0.14em] text-deep-fg">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent-light" aria-hidden="true" />
                      Current
                    </span>
                  )}
                </Reveal>

                <Reveal
                  delay={0.1}
                  className="flex min-w-0 flex-[1_1_480px] flex-col gap-4 rounded-[14px] border border-border bg-card p-[clamp(20px,3vw,30px)] transition-colors duration-300 hover:border-primary"
                >
                  <div className="flex flex-col gap-1">
                    <h3 className="font-heading text-[clamp(21px,2.1vw,26px)] font-semibold leading-[1.15] tracking-[-0.02em]">
                      {job.title}
                    </h3>
                    <span className="text-[15px] font-semibold leading-[1.4] text-accent-deep">
                      {job.company}
                    </span>
                  </div>
                  <Bullets items={job.bullets.slice(0, LEAD_BULLETS)} />
                  {rest.length > 0 && (
                    <Disclosure
                      contentClassName="pb-4"
                      closedLabel={`Show ${rest.length} more`}
                      openLabel="Show less"
                      buttonClassName="inline-flex min-h-11 items-center gap-2 font-mono text-xs font-semibold uppercase leading-none tracking-[0.12em] text-accent-deep transition-colors hover:text-foreground"
                    >
                      <Bullets items={rest} />
                    </Disclosure>
                  )}
                </Reveal>
              </article>
            );
          })}
        </div>

        {education.map((item) => (
          <Reveal
            key={item.institution}
            className="mt-2 flex flex-wrap items-center gap-3.5 rounded-xl border border-border bg-tint px-[22px] py-5"
          >
            <span className="grid h-[38px] w-[38px] flex-none place-items-center rounded-[10px] bg-deep text-accent-light">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="font-mono text-[11px] font-medium uppercase leading-[1.4] tracking-[0.16em] text-muted-foreground">
              Education
            </span>
            <span className="text-[16.5px] font-semibold leading-[1.4]">
              {item.degree}
              {item.field ? `, ${item.field}` : ""}, {item.institution}, {item.period}
            </span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
