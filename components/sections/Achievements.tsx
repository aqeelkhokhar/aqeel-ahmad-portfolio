import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { CountUp } from "@/components/motion/CountUp";
import { achievements } from "@/data/achievements";

// Fixed dark surface: the one section where the numbers do the talking.
export function Achievements() {
  if (!achievements.length) return null;

  return (
    <section id="proof" className="relative overflow-hidden bg-deep text-deep-fg">
      <div className="wrap section-y">
        <SectionHeading
          tone="deep"
          index="04"
          eyebrow="Proof of shipping"
          title="Shipping, measured."
          description="Outcomes from the work, not vanity metrics."
        />

        <div className="grid gap-px overflow-hidden rounded-[14px] border border-deep-line bg-deep-line sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((a, i) => (
            <Reveal key={a.title} delay={(i % 3) * 0.08} className="h-full bg-deep">
              <div className="flex h-full min-h-[280px] flex-col gap-3.5 px-[30px] pb-[38px] pt-[34px] transition-colors duration-300 hover:bg-deep-2">
                <span className="font-heading text-[clamp(60px,6vw,88px)] font-bold leading-[0.9] tracking-[-0.05em] text-accent-light">
                  <CountUp value={a.metric} />
                </span>
                <span className="mt-auto font-heading text-[21px] font-semibold leading-[1.2] tracking-[-0.015em]">
                  {a.title}
                </span>
                <span className="text-[15px] leading-[1.6] text-deep-muted">{a.description}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
