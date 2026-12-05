import Link from "next/link";
import { landingPath, regionPages, servicePages } from "@/data/landings";
import { navItems } from "@/data/nav";
import { personalInfo } from "@/data/personal";
import { socialLinks } from "@/data/social";
import { tracks } from "@/data/tracks";
import { brandLabel } from "@/lib/brand";
import { whatsappLink } from "@/lib/utils";

const heading = "label-mono mb-1 text-accent-light";
const link = "inline-flex min-h-11 items-center text-[15.5px] text-deep-fg transition-colors hover:text-accent-light";

// Shared by the home page and the track landing pages, so section links are
// root-relative ("/#services").
export function Footer() {
  const wa = whatsappLink(personalInfo.countryCode, personalInfo.phone);

  return (
    <footer className="overflow-hidden bg-deep text-deep-fg">
      <div className="wrap grid gap-10 pb-[clamp(40px,5vw,64px)] pt-[clamp(56px,7vw,96px)] sm:grid-cols-2 lg:grid-cols-[minmax(0,1.5fr)_repeat(2,minmax(0,1fr))_minmax(0,1.3fr)_minmax(0,0.8fr)]">
        <div className="flex max-w-[520px] flex-col items-start gap-5 sm:col-span-2 lg:col-span-1">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-deep-line px-3 py-[7px] font-mono text-[11px] font-medium uppercase leading-none tracking-[0.14em] text-deep-muted">
            <span className="relative flex h-[7px] w-[7px] flex-none" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-light opacity-70" />
              <span className="relative inline-flex h-[7px] w-[7px] rounded-full bg-accent-light" />
            </span>
            Open for contracts
          </span>
          <div className="flex items-center gap-4">
            <span
              className="grid h-14 w-14 flex-none place-items-center rounded-xl bg-accent-light font-heading text-[22px] font-extrabold leading-none tracking-[-0.04em] text-deep"
              aria-hidden="true"
            >
              AA
            </span>
            <span className="flex flex-col gap-1">
              <span className="font-heading text-[clamp(28px,3.2vw,40px)] font-bold leading-none tracking-[-0.035em]">
                {personalInfo.name}
                <span className="text-accent-light">.</span>
              </span>
              <span className="font-mono text-xs font-medium uppercase leading-[1.4] tracking-[0.12em] text-deep-muted">
                {brandLabel}
              </span>
            </span>
          </div>
          <p className="max-w-[44ch] text-base leading-[1.6] text-deep-muted">
            Senior mobile and full-stack engineer in Lahore, shipping React Native, Flutter and
            Next.js products from first commit to the App Store.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-col items-start">
          <span className={heading}>Navigate</span>
          {navItems.map((item) => (
            <a key={item.id} href={`/#${item.id}`} className={link}>
              {item.label}
            </a>
          ))}
          <Link href="/work" className={link}>
            Case studies
          </Link>
        </nav>

        <nav aria-label="Services" className="flex flex-col items-start">
          <span className={heading}>Services</span>
          <Link href="/mobile" className={link}>
            Mobile apps
          </Link>
          <Link href="/frontend" className={link}>
            Web and frontend
          </Link>
          {servicePages.map((p) => (
            <Link key={p.slug} href={landingPath(p)} className={link}>
              {p.label}
            </Link>
          ))}
          <span className={`${heading} mt-5`}>Markets</span>
          {regionPages.map((p) => (
            <Link key={p.slug} href={landingPath(p)} className={link}>
              {p.label}
            </Link>
          ))}
        </nav>

        <div className="flex min-w-0 flex-col items-start">
          <span className={heading}>Contact</span>
          <a href={`mailto:${personalInfo.email}`} className={`${link} [overflow-wrap:anywhere]`}>
            {personalInfo.email}
          </a>
          <a href={wa} target="_blank" rel="noopener noreferrer" className={link}>
            WhatsApp
          </a>
          <a href={personalInfo.bookingUrl} target="_blank" rel="noopener noreferrer" className={link}>
            Book a call
          </a>
        </div>

        <div className="flex flex-col items-start">
          <span className={heading}>Resume</span>
          <a href={tracks.mobile.cvHref} target="_blank" rel="noopener noreferrer" className={link}>
            Mobile CV
          </a>
          <a href={tracks.frontend.cvHref} target="_blank" rel="noopener noreferrer" className={link}>
            Frontend CV
          </a>
          {socialLinks.map((s) => (
            <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className={link}>
              {s.label} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>

      {/* Extra bottom padding below md clears the fixed booking bar. */}
      <div className="wrap flex flex-wrap items-center justify-between gap-4 border-t border-deep-line pb-[100px] pt-7 font-mono text-[11.5px] font-medium uppercase leading-[1.4] tracking-[0.12em] text-deep-muted md:pb-9">
        <span className="flex items-center gap-3">
          <span
            className="grid h-[22px] w-[22px] flex-none place-items-center rounded bg-accent-light font-heading text-[11px] font-extrabold leading-none tracking-[-0.04em] text-deep"
            aria-hidden="true"
          >
            AA
          </span>
          © {new Date().getFullYear()} {personalInfo.name} · All rights reserved
        </span>
        <a href="#top" className="inline-flex min-h-11 items-center transition-colors hover:text-accent-light">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
