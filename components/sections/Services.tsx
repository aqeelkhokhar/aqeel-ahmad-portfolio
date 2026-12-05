"use client";

import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { useBooking } from "@/components/BookingProvider";
import Link from "next/link";
import { services, servicesNote } from "@/data/services";
import { landingPages, landingPath } from "@/data/landings";

const serviceLinks = [
  { href: "/mobile", label: "Mobile app development" },
  { href: "/frontend", label: "Web and frontend development" },
  ...landingPages.map((p) => ({ href: landingPath(p), label: p.label })),
];
import { cn } from "@/lib/utils";

export function Services() {
  const booking = useBooking();

  return (
    <section id="services" className="scroll-mt-16 bg-tint">
      <div className="wrap section-y">
        <SectionHeading
          index="02"
          eyebrow={`Engagements · ${services.length} ways to work together`}
          title="Plug me into your roadmap."
          description="A fixed-scope project, a monthly engagement or hourly support. Pick the shape that fits, and every one starts with a free 20 minute call."
        />

        <div className="grid items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service, i) => {
            const f = Boolean(service.featured);
            return (
              <Reveal key={service.title} delay={0.09 * i} className="h-full">
                <article
                  className={cn(
                    "flex h-full flex-col rounded-[14px] border transition-[transform,border-color] duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1.5 hover:border-primary",
                    f ? "border-deep bg-deep text-deep-fg" : "border-border bg-card"
                  )}
                >
                  <div
                    className={cn(
                      "flex min-h-[52px] items-center justify-between gap-2.5 border-b px-[22px] py-[15px]",
                      f ? "border-deep-line" : "border-border"
                    )}
                  >
                    <span
                      className={cn(
                        "font-mono text-[11px] font-medium uppercase leading-[1.4] tracking-[0.16em]",
                        f ? "text-deep-muted" : "text-muted-foreground"
                      )}
                    >
                      {service.timeline}
                    </span>
                    {f && (
                      <span className="whitespace-nowrap rounded bg-primary px-2 py-1 font-mono text-[11px] font-semibold uppercase leading-[1.3] tracking-[0.14em] text-primary-foreground">
                        Most booked
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col gap-[18px] px-[22px] pb-[22px] pt-6">
                    <h3 className="font-heading text-[23px] font-semibold leading-[1.15] tracking-[-0.02em]">
                      {service.title}
                    </h3>
                    {service.price && (
                      <div className="flex flex-col gap-0.5">
                        <span
                          className={cn(
                            "font-heading text-[46px] font-bold leading-none tracking-[-0.045em]",
                            f ? "text-accent-light" : "text-primary"
                          )}
                        >
                          {service.price}
                        </span>
                        {service.unit && (
                          <span
                            className={cn(
                              "font-mono text-[11px] font-medium uppercase leading-[1.5] tracking-[0.14em]",
                              f ? "text-deep-muted" : "text-muted-foreground"
                            )}
                          >
                            {service.unit}
                          </span>
                        )}
                      </div>
                    )}
                    <p
                      className={cn(
                        "text-[15px] leading-[1.6]",
                        f ? "text-deep-muted" : "text-muted-foreground"
                      )}
                    >
                      {service.pitch}
                    </p>

                    <ul className="flex flex-1 flex-col gap-[11px]">
                      {service.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-3 text-[14.5px] leading-[1.5]">
                          <span
                            className="mt-2 h-1.5 w-1.5 flex-none bg-primary"
                            aria-hidden="true"
                          />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={booking.open}
                      className={cn(
                        "mt-2 flex items-center justify-between gap-2.5 rounded-lg px-[18px] py-[15px] text-left text-[15px] font-semibold leading-[1.2] transition-colors hover:bg-primary hover:text-primary-foreground",
                        f ? "bg-accent-light text-deep" : "bg-chip text-foreground"
                      )}
                    >
                      {service.cta}
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <div className="mt-5 flex items-start gap-3.5 rounded-xl border border-dashed border-primary/45 bg-card px-[22px] py-[18px]">
            <span className="mt-1.5 h-2 w-2 flex-none bg-primary" aria-hidden="true" />
            <p className="font-mono text-[12.5px] font-medium leading-[1.7] tracking-[0.04em] text-ink2">
              {servicesNote}
            </p>
          </div>
        </Reveal>

        <nav aria-label="Services in detail" className="mt-8 flex flex-col gap-3.5">
          <span className="label-mono text-[11.5px] text-muted-foreground">Services in detail</span>
          <ul className="flex flex-wrap gap-2.5">
            {serviceLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-card px-4 text-[15px] font-semibold transition-colors hover:border-primary hover:text-accent-deep"
                >
                  {l.label}
                  <span aria-hidden="true" className="text-primary">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
