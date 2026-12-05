import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";

type Props = {
  /** Two digit section number shown before the eyebrow, for example "01". */
  index?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  /** "deep" for headings that sit on the dark green surface. */
  tone?: "light" | "deep";
  className?: string;
};

const delay = (ms: number) => ({ "--gr-delay": `${ms}ms` }) as CSSProperties;

// Document-style section header with an orchestrated entrance: the hairline
// rule draws across, the signal square stamps in, the title rises out of a
// clip and the description follows (gr-* classes, see globals.css).
export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  tone = "light",
  className,
}: Props) {
  const deep = tone === "deep";
  const label = [index, eyebrow].filter(Boolean).join(" · ");

  return (
    <Reveal variant="group" className={cn("mb-[clamp(40px,5vw,64px)]", className)}>
      <div
        className={cn("gr-rule h-px w-full", deep ? "bg-deep-line" : "bg-border")}
        aria-hidden="true"
      />
      <div className={cn("grid items-end gap-x-16 gap-y-6 pt-7", description && "lg:grid-cols-2")}>
        <div>
          {label && (
            <span
              className={cn(
                "label-mono inline-flex items-center gap-2.5 text-[11.5px]",
                deep ? "text-deep-muted" : "text-muted-foreground"
              )}
            >
              <span
                className={cn(
                  "gr-stamp h-2 w-2 flex-shrink-0",
                  deep ? "bg-accent-light" : "bg-primary"
                )}
                style={delay(150)}
                aria-hidden="true"
              />
              <span className="gr-fade" style={delay(100)}>
                {label}
              </span>
            </span>
          )}
          <h2 className="mt-[18px] overflow-hidden font-heading text-[clamp(38px,5vw,68px)] font-semibold leading-[1.02] tracking-[-0.035em]">
            <span className="gr-line block pb-[0.08em]" style={delay(180)}>
              {title}
            </span>
          </h2>
        </div>
        {description && (
          <p
            className={cn(
              "gr-fade max-w-[44ch] text-lg leading-[1.6]",
              deep ? "text-deep-muted" : "text-muted-foreground"
            )}
            style={delay(320)}
          >
            {description}
          </p>
        )}
      </div>
    </Reveal>
  );
}
