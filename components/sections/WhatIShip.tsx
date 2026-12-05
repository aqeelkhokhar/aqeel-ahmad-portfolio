"use client";

import Link from "next/link";
import { projects, releaseType } from "@/data/projects";
import { shipItems } from "@/data/ship";
import { showLedger } from "@/lib/ledger";

const Label = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase leading-[1.3] tracking-[0.14em] text-accent-deep">
    <span className="h-1.5 w-1.5 flex-none bg-primary" aria-hidden="true" />
    {children}
  </span>
);

// Six-cell strip under the hero: the kinds of product on offer. The two cells
// that map to a ledger filter are buttons and carry the live count.
export function WhatIShip() {
  return (
    <section aria-label="What I ship" className="border-b border-border bg-card">
      <div className="wrap">
        <div className="grid grid-cols-2 gap-px border-x border-border bg-border min-[600px]:grid-cols-3 lg:grid-cols-6">
          {shipItems.map((item) => {
            const text = <span className="text-[14.5px] leading-[1.5] text-ink2">{item.text}</span>;
            if (item.href) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex min-w-0 flex-col gap-2.5 bg-card px-5 pb-6 pt-[22px] transition-[background-color,box-shadow] duration-300 hover:bg-tint hover:shadow-[inset_0_-2px_0_hsl(var(--primary))]"
                >
                  <span className="flex flex-wrap items-center justify-between gap-2">
                    <Label>{item.label}</Label>
                    <span className="whitespace-nowrap font-mono text-[11px] font-medium leading-none text-primary">
                      Details →
                    </span>
                  </span>
                  {text}
                </Link>
              );
            }
            if (!item.filter) {
              return (
                <div key={item.label} className="flex min-w-0 flex-col gap-2.5 bg-card px-5 pb-6 pt-[22px]">
                  <Label>{item.label}</Label>
                  {text}
                </div>
              );
            }
            const filter = item.filter;
            const count = projects.filter((p) => releaseType(p) === filter).length;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => showLedger(filter)}
                className="flex min-w-0 flex-col gap-2.5 bg-card px-5 pb-6 pt-[22px] text-left transition-[background-color,box-shadow] duration-300 hover:bg-tint hover:shadow-[inset_0_-2px_0_hsl(var(--primary))]"
              >
                <span className="flex flex-wrap items-center justify-between gap-2">
                  <Label>{item.label}</Label>
                  <span className="whitespace-nowrap font-mono text-[11px] font-medium leading-none text-primary">
                    {count} in ledger →
                  </span>
                </span>
                {text}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
