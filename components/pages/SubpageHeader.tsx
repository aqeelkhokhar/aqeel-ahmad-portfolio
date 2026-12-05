import Link from "next/link";
import { personalInfo } from "@/data/personal";
import { brandLabel } from "@/lib/brand";

const nav = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/#process", label: "Process" },
  { href: "/#contact", label: "Contact" },
];

// Header for every page other than the home page: brand mark, the main
// crawlable links and the booking button.
export function SubpageHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="wrap flex min-h-[64px] items-center gap-5">
        <Link href="/" className="mr-auto flex min-h-11 min-w-0 items-center gap-3">
          <span
            className="grid h-9 w-9 flex-none place-items-center rounded-lg bg-primary font-heading text-sm font-extrabold leading-none tracking-[-0.04em] text-primary-foreground"
            aria-hidden="true"
          >
            AA
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="truncate font-heading text-[17px] font-semibold leading-[1.15] tracking-[-0.02em]">
              {personalInfo.name}
            </span>
            <span className="whitespace-nowrap font-mono text-[11px] font-medium uppercase leading-[1.4] tracking-[0.14em] text-muted-foreground">
              {brandLabel}
            </span>
          </span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="inline-flex min-h-11 items-center text-[15px] font-medium text-ink2 transition-colors hover:text-primary"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <a
          href={personalInfo.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 flex-none items-center rounded-lg bg-primary px-4 text-[15px] font-semibold leading-none text-primary-foreground transition-colors hover:bg-foreground"
        >
          Book a call
        </a>
      </div>
    </header>
  );
}
