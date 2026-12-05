"use client";

import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Magnetic } from "@/components/motion/Magnetic";
import { useBooking } from "@/components/BookingProvider";
import { personalInfo } from "@/data/personal";
import { projects } from "@/data/projects";
import { whatsappLink } from "@/lib/utils";

const delay = (ms: number) => ({ "--gr-delay": `${ms}ms` }) as CSSProperties;

// "+92 302 337 6494" from the stored country code and number.
const phoneLabel = `+${personalInfo.countryCode} ${personalInfo.phone.replace(
  /^(\d{3})(\d{3})(\d+)$/,
  "$1 $2 $3"
)}`;

export function Contact() {
  const booking = useBooking();
  const wa = whatsappLink(
    personalInfo.countryCode,
    personalInfo.phone,
    `Hi ${personalInfo.name.split(" ")[0]}, I would love to chat about a project.`
  );
  const mailto = `mailto:${personalInfo.email}?subject=${encodeURIComponent("Project enquiry")}`;
  // The next slot in the ledger: one past the newest release ID.
  const nextId = `R-${String(projects.length + 1).padStart(3, "0")}`;
  const label = "font-mono text-[11px] font-semibold uppercase leading-[1.4] tracking-[0.18em]";
  const value = "font-heading text-lg font-semibold leading-[1.3]";

  return (
    <section id="contact" className="scroll-mt-14 overflow-hidden bg-primary text-primary-foreground">
      <div className="wrap pb-[clamp(56px,6vw,80px)] pt-[clamp(80px,10vw,144px)]">
        <Reveal variant="group">
          <span className="gr-fade inline-flex items-center gap-2.5 font-mono text-xs font-semibold uppercase leading-[1.4] tracking-[0.18em]">
            <span className="h-2 w-2 bg-primary-foreground" aria-hidden="true" />
            {nextId} · Next release
          </span>
          <h2 className="mt-6 font-heading text-[clamp(60px,11vw,168px)] font-bold leading-[0.9] tracking-[-0.055em]">
            <span className="block overflow-hidden pb-[0.04em]">
              <span className="gr-line block" style={delay(80)}>
                Ship yours
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="gr-line block" style={delay(180)}>
                next.
              </span>
            </span>
          </h2>

          <div className="mt-9 grid items-end gap-x-16 gap-y-9 lg:grid-cols-2">
            <p
              className="gr-fade max-w-[38ch] text-[clamp(19px,1.8vw,24px)] font-medium leading-[1.45]"
              style={delay(260)}
            >
              The fastest way to start is a 20 minute discovery call. It is free, zero pressure,
              and you leave with a clear read on scope either way.
            </p>
            <div className="gr-fade flex flex-wrap gap-3" style={delay(340)}>
              <Magnetic strength={0.22}>
                <button
                  type="button"
                  onClick={booking.open}
                  className="inline-flex items-center gap-3 rounded-[10px] bg-primary-foreground px-[26px] py-[19px] text-[17px] font-semibold leading-none text-accent-deep transition-colors hover:bg-tint"
                >
                  Book a discovery call
                  <ArrowUpRight className="h-[18px] w-[18px]" strokeWidth={2.2} aria-hidden="true" />
                </button>
              </Magnetic>
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-[10px] border-[1.5px] border-primary-foreground px-6 py-[18px] text-[17px] font-semibold leading-none transition-colors hover:bg-primary-foreground hover:text-accent-deep"
              >
                Message on WhatsApp
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <dl className="mt-[clamp(48px,6vw,80px)] grid gap-6 border-t-[1.5px] border-primary-foreground pt-7 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex min-w-0 flex-col gap-1.5">
              <dt className={label}>Email</dt>
              <dd>
                <a href={mailto} className={`${value} inline-flex min-h-11 items-center [overflow-wrap:anywhere] hover:opacity-75`}>
                  {personalInfo.email}
                </a>
              </dd>
            </div>
            <div className="flex flex-col gap-1.5">
              <dt className={label}>WhatsApp</dt>
              <dd>
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${value} inline-flex min-h-11 items-center hover:opacity-75`}
                >
                  {phoneLabel}
                </a>
              </dd>
            </div>
            <div className="flex flex-col gap-1.5">
              <dt className={label}>Base</dt>
              <dd className={value}>{personalInfo.location} · GMT+5 · replies within 24h</dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
