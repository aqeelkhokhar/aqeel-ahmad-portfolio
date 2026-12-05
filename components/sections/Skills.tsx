import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Disclosure } from "@/components/Disclosure";
import { coreStack, skills } from "@/data/skills";

// The core stack up front; the full spec sheet sits behind one disclosure so
// the page stays scannable for a buyer and complete for an engineer.
export function Skills() {
  const categoryCount = (
    <span className="font-mono text-[11px] font-medium text-muted-foreground">
      {skills.length} categories
    </span>
  );

  return (
    <section id="stack" className="bg-tint">
      <div className="wrap section-y">
        <SectionHeading
          index="07"
          eyebrow="Stack"
          title="The core stack."
          description="Every tool here has shipped to production, nothing listed from a tutorial."
          className="mb-[clamp(32px,4vw,48px)]"
        />

        <div className="flex flex-wrap gap-2.5">
          {coreStack.map((t, i) => (
            <Reveal
              as="span"
              variant="pop"
              key={t}
              delay={0.06 + i * 0.04}
              className="cursor-default rounded-lg border border-border bg-card px-4 py-[11px] text-[15.5px] font-semibold leading-[1.2] transition-colors duration-200 hover:border-deep hover:bg-deep hover:text-deep-fg"
            >
              {t}
            </Reveal>
          ))}
        </div>

        <Disclosure
          buttonFirst
          className="mt-7"
          contentClassName="pt-6"
          closedLabel={<>Show full stack {categoryCount}</>}
          openLabel={<>Hide full stack {categoryCount}</>}
          buttonClassName="inline-flex items-center gap-2.5 rounded-lg border border-border bg-card px-[18px] py-[13px] text-[14.5px] font-semibold leading-none transition-colors hover:border-foreground"
        >
          <dl>
            {skills.map((group, i) => (
              <div
                key={group.category}
                className="flex flex-wrap gap-x-10 gap-y-3 border-t border-border py-5"
              >
                <dt className="flex flex-[0_1_280px] items-baseline gap-3.5">
                  <span className="font-mono text-xs font-semibold leading-none text-accent-deep">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-heading text-[19px] font-semibold leading-[1.2] tracking-[-0.015em]">
                    {group.category}
                  </span>
                </dt>
                <dd className="flex min-w-0 flex-[1_1_380px] flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-border bg-card px-3 py-[7px] text-[13.5px] font-medium leading-[1.2]"
                    >
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Disclosure>
      </div>
    </section>
  );
}
