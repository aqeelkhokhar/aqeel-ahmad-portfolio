import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Disclosure } from "@/components/Disclosure";
import { personalInfo } from "@/data/personal";

export function About() {
  const [lede, ...rest] = personalInfo.summary;

  return (
    <section id="profile" className="scroll-mt-16">
      <div className="wrap section-y">
        <SectionHeading
          index="06"
          eyebrow="Profile"
          title="The engineer behind the releases."
          description="Architecture, releases and reliability, owned end to end from first commit to store review."
        />

        <div className="grid items-start gap-x-[clamp(40px,6vw,96px)] gap-y-10 lg:grid-cols-2">
          <div className="flex flex-col gap-5 text-[17.5px] leading-[1.72] text-ink2">
            <Reveal as="p">{lede}</Reveal>
            {rest.length > 0 && (
              <Disclosure
                contentClassName="pb-5"
                closedLabel="Read more"
                openLabel="Show less"
                buttonClassName="inline-flex items-center gap-2.5 rounded-lg border border-border bg-card px-4 py-3 text-[14.5px] font-semibold leading-none text-foreground transition-colors hover:border-foreground"
              >
                <div className="flex flex-col gap-5">
                  {rest.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </Disclosure>
            )}
          </div>

          <Reveal
            variant="side"
            delay={0.2}
            className="flex flex-col gap-1.5 rounded-[14px] bg-deep p-[30px] text-deep-fg lg:sticky lg:top-24"
          >
            <span className="label-mono mb-3 text-accent-light">What you get</span>
            {personalInfo.highlights.map((h, i) => (
              <div key={h} className="flex items-start gap-4 border-t border-deep-line py-[15px]">
                <span className="flex-none font-mono text-xs font-semibold leading-[1.6] text-accent-light">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[16.5px] font-medium leading-[1.5]">{h}</span>
              </div>
            ))}
            <a
              href={personalInfo.resumeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center justify-between rounded-lg bg-deep-2 px-[18px] py-4 text-[15px] font-semibold leading-none transition-colors hover:bg-accent-light hover:text-deep"
            >
              Download CV
              <span aria-hidden="true">↓</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
