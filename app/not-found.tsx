import type { Metadata } from "next";
import { SubpageHeader } from "@/components/pages/SubpageHeader";
import { Eyebrow, LinkPills } from "@/components/pages/parts";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <SubpageHeader />
      <main className="relative overflow-hidden">
        <div className="hero-grid absolute inset-0" aria-hidden="true" />
        <div className="relative wrap flex min-h-[60vh] flex-col items-start justify-center gap-6 py-20">
          <Eyebrow>404 · Not in the ledger</Eyebrow>
          <h1 className="max-w-[18ch] font-heading text-[clamp(36px,6vw,76px)] font-bold leading-[1] tracking-[-0.04em]">
            This page was never released.
          </h1>
          <p className="max-w-[56ch] text-lg leading-[1.6] text-ink2">
            The link may be old or mistyped. These pages are live:
          </p>
          <LinkPills
            links={[
              { href: "/", label: "Home" },
              { href: "/work", label: "Case studies" },
              { href: "/services", label: "Services" },
            ]}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
