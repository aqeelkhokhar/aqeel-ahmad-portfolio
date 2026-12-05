import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { personalInfo } from "@/data/personal";
import type { Project } from "@/data/types";
import { releaseType } from "@/data/projects";
import type { FaqItem } from "@/data/types";
import { whatsappLink } from "@/lib/utils";

export const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <span className="label-mono inline-flex items-start gap-2.5 text-[11.5px] text-muted-foreground">
    <span className="mt-[5px] h-2 w-2 flex-none bg-primary" aria-hidden="true" />
    {children}
  </span>
);

export const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-heading text-[clamp(28px,3.4vw,44px)] font-semibold leading-[1.06] tracking-[-0.03em]">
    {children}
  </h2>
);

export const SquareList = ({ items }: { items: string[] }) => (
  <ul className="flex flex-col gap-3.5">
    {items.map((item) => (
      <li key={item} className="flex items-start gap-3.5 text-[16.5px] leading-[1.6] text-ink2">
        <span className="mt-[11px] h-1.5 w-1.5 flex-none bg-primary" aria-hidden="true" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

export const Chips = ({ items }: { items: string[] }) => (
  <ul className="flex flex-wrap gap-2">
    {items.map((t) => (
      <li
        key={t}
        className="rounded-md border border-border bg-chip px-[11px] py-1.5 font-mono text-xs font-medium leading-[1.2]"
      >
        {t}
      </li>
    ))}
  </ul>
);

export const ProofGrid = ({ items }: { items: { value: string; label: string }[] }) => (
  <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-border bg-border lg:grid-cols-4">
    {items.map((p) => (
      <div key={p.label} className="flex flex-col-reverse justify-end gap-2 bg-card px-5 py-6 sm:px-7">
        <dt className="text-[14.5px] leading-[1.5] text-muted-foreground">{p.label}</dt>
        <dd className="font-heading text-[clamp(26px,3.2vw,40px)] font-bold leading-none tracking-[-0.035em] text-accent-deep">
          {p.value}
        </dd>
      </div>
    ))}
  </dl>
);

// Case study card: the whole card is one link to /work/<slug>.
export function WorkCard({ p }: { p: Project }) {
  return (
    <Link
      href={`/work/${p.slug}`}
      className="group flex h-full flex-col gap-3 rounded-[14px] border border-border bg-card p-6 transition-colors hover:border-primary"
    >
      <span className="label-mono flex items-center justify-between gap-3 text-[11px] text-muted-foreground">
        <span>{releaseType(p)}</span>
        <span>{p.period}</span>
      </span>
      <h3 className="font-heading text-[21px] font-semibold leading-[1.2] tracking-[-0.02em]">{p.title}</h3>
      <p className="flex-1 text-[15px] leading-[1.6] text-muted-foreground">{p.description}</p>
      <span className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-accent-deep">
        Read the case study
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
      </span>
    </Link>
  );
}

// Answers stay in the DOM and open without JavaScript.
export const FaqList = ({ items }: { items: FaqItem[] }) => (
  <div className="flex flex-col gap-3">
    {items.map((f) => (
      <details key={f.question} className="group rounded-xl border border-border bg-card open:border-foreground">
        <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-heading text-[18px] font-semibold leading-[1.3] tracking-[-0.01em] [&::-webkit-details-marker]:hidden">
          <h3 className="font-[inherit] text-[length:inherit]">{f.question}</h3>
          <span
            aria-hidden="true"
            className="grid h-8 w-8 flex-none place-items-center rounded-full bg-chip text-lg leading-none transition-transform duration-300 group-open:rotate-45"
          >
            +
          </span>
        </summary>
        <p className="px-5 pb-5 text-[16px] leading-[1.7] text-ink2">{f.answer}</p>
      </details>
    ))}
  </div>
);

export function CtaBand({ title, text }: { title: string; text: string }) {
  const wa = whatsappLink(personalInfo.countryCode, personalInfo.phone);
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="wrap section-y flex flex-col items-start gap-6">
        <h2 className="max-w-[18ch] font-heading text-[clamp(34px,5vw,64px)] font-bold leading-[1.02] tracking-[-0.035em]">
          {title}
        </h2>
        <p className="max-w-[52ch] text-lg leading-[1.6]">{text}</p>
        <div className="flex flex-wrap gap-3">
          <a
            href={personalInfo.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[56px] items-center gap-3 rounded-[10px] bg-primary-foreground px-[26px] text-[17px] font-semibold leading-none text-accent-deep transition-colors hover:bg-tint"
          >
            Book a discovery call
            <ArrowUpRight className="h-[18px] w-[18px]" strokeWidth={2.2} aria-hidden="true" />
          </a>
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[56px] items-center rounded-[10px] border-[1.5px] border-primary-foreground px-6 text-[17px] font-semibold leading-none transition-colors hover:bg-primary-foreground hover:text-accent-deep"
          >
            Message on WhatsApp
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-flex min-h-[56px] items-center px-2 text-[17px] font-semibold underline underline-offset-4 [overflow-wrap:anywhere]"
          >
            {personalInfo.email}
          </a>
        </div>
      </div>
    </section>
  );
}

export const LinkPills = ({ links }: { links: { href: string; label: string }[] }) => (
  <ul className="flex flex-wrap gap-2.5">
    {links.map((l) => (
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
);
