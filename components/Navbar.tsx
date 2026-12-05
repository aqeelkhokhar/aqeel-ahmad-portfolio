"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Magnetic } from "@/components/motion/Magnetic";
import { useBooking } from "@/components/BookingProvider";
import { navItems } from "@/data/nav";
import { personalInfo } from "@/data/personal";
import { brandLabel } from "@/lib/brand";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [active, setActive] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);
  const booking = useBooking();

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  return (
    // header-drop is CSS-only so the navbar is visible before hydration.
    <header className="header-drop sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="wrap flex items-center gap-[clamp(12px,2vw,28px)] py-3"
      >
        <a href="#home" className="mr-auto flex min-w-0 items-center gap-3" aria-label="Back to top">
          <span
            className="grid h-[34px] w-[34px] flex-none place-items-center rounded-md bg-primary font-heading text-[15px] font-extrabold tracking-[-0.04em] text-primary-foreground"
            aria-hidden="true"
          >
            AA
          </span>
          <span className="flex min-w-0 flex-col leading-[1.1]">
            <span className="whitespace-nowrap font-heading text-[17px] font-bold tracking-[-0.02em]">
              {personalInfo.name}
            </span>
            <span className="whitespace-nowrap font-mono text-[10.5px] font-medium uppercase leading-[1.4] tracking-[0.14em] text-muted-foreground">
              {brandLabel}
            </span>
          </span>
        </a>

        <div className="hidden gap-6 whitespace-nowrap text-[15px] font-medium lg:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active === item.id ? "true" : undefined}
              className={cn(
                "transition-colors hover:text-foreground",
                active === item.id ? "text-foreground" : "text-muted-foreground"
              )}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Wrapper owns the breakpoint: Magnetic sets its own inline display. */}
        <div className="hidden flex-none min-[560px]:block">
          <Magnetic strength={0.22}>
          <button
            type="button"
            onClick={booking.open}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-primary px-4 py-[11px] text-[15px] font-semibold leading-none text-primary-foreground transition-colors hover:bg-foreground"
          >
            Book a call
            <ArrowUpRight className="h-[15px] w-[15px]" strokeWidth={2.2} aria-hidden="true" />
          </button>
        </Magnetic>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          className="inline-flex flex-none items-center gap-2.5 rounded-md border border-border bg-card px-3.5 py-2.5 font-mono text-xs font-semibold uppercase leading-none tracking-[0.14em] lg:hidden"
        >
          <span className="flex w-4 flex-col gap-1" aria-hidden="true">
            <span
              className={cn(
                "h-0.5 bg-foreground transition-transform duration-300",
                menuOpen && "translate-y-[3px] rotate-45"
              )}
            />
            <span
              className={cn(
                "h-0.5 bg-foreground transition-transform duration-300",
                menuOpen && "-translate-y-[3px] -rotate-45"
              )}
            />
          </span>
          {menuOpen ? "Close" : "Menu"}
        </button>
      </nav>

      {menuOpen && (
        <div
          id="site-menu"
          className="reveal-fade max-h-[calc(100svh-60px)] overflow-y-auto border-t border-border bg-background px-[clamp(16px,4vw,48px)] pb-6 pt-2 lg:hidden"
        >
          {navItems.map((item, i) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between border-b border-border py-4 font-heading text-2xl font-semibold leading-[1.1] tracking-[-0.02em]"
            >
              {item.label}
              <span className="font-mono text-[11px] font-medium text-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              booking.open();
            }}
            className="mt-5 flex w-full items-center justify-between rounded-lg bg-primary px-5 py-[17px] text-base font-semibold leading-none text-primary-foreground"
          >
            Book a discovery call
            <span aria-hidden="true">↗</span>
          </button>
        </div>
      )}
    </header>
  );
}
