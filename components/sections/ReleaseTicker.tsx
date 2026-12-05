import { projects, releaseId } from "@/data/projects";

// Ambient marquee of real shipped releases on the signal green band. Pure CSS
// (no hydration), pauses on hover, and reduced motion freezes it via the
// global media query. aria-hidden: every release also appears in the ledger.
export function ReleaseTicker() {
  const run = (
    <div className="flex w-max items-center gap-11 pr-11">
      {projects.map((p, i) => (
        <span key={p.slug} className="inline-flex items-center gap-3.5 whitespace-nowrap">
          <span className="h-[7px] w-[7px] flex-none bg-primary-foreground" />
          <span className="font-semibold">{releaseId(i)}</span>
          <span>{p.title}</span>
          <span className="opacity-90">{p.period}</span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      aria-hidden="true"
      className="ticker-wrap overflow-hidden bg-primary py-[15px] font-mono text-[12.5px] font-semibold uppercase leading-none tracking-[0.14em] text-primary-foreground"
    >
      <div className="ticker flex w-max">
        {run}
        {run}
      </div>
    </div>
  );
}
