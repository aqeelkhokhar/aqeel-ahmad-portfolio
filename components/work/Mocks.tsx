import { cn } from "@/lib/utils";

// Abstract product mocks for the featured cards. They are deliberately
// generic (no client UI, no client names): the card copy carries the facts,
// the mock only says "phone app" or "web platform".

export type MockConfig =
  | { kind: "phone"; top: "card" | "ring" | "calendar"; block?: "accent" | "deep" }
  | { kind: "web"; hero: "split" | "dark" };

const CALENDAR = Array.from({ length: 21 }, (_, i) =>
  i === 9 ? "bg-primary" : i === 3 || i === 16 ? "bg-accent-light" : "bg-chip"
);

function ListRow({ lead, a, b }: { lead: string; a: string; b: string }) {
  return (
    <div className="flex items-center gap-1.5 rounded-[7px] border border-border p-1.5">
      <span className={cn("h-4 w-4 rounded", lead)} />
      <span className="flex flex-1 flex-col gap-[3px]">
        <span className={cn("h-[5px] rounded-sm bg-foreground/70", a)} />
        <span className={cn("h-1 rounded-sm bg-border", b)} />
      </span>
    </div>
  );
}

function PhoneMock({ top, block }: { top: "card" | "ring" | "calendar"; block?: "accent" | "deep" }) {
  return (
    <div className="relative flex aspect-[9/18.5] h-[84%] translate-y-[10%] flex-col gap-[7px] rounded-[22px] border-[5px] border-deep bg-card px-[9px] py-2.5 shadow-[0_22px_40px_-22px_rgba(22,32,27,0.55)]">
      <span className="mb-0.5 h-[5px] w-[32%] self-center rounded bg-deep" />
      <div className="flex items-center gap-1.5">
        <span className="h-3.5 w-3.5 rounded-full bg-chip" />
        <span className="h-1.5 flex-1 rounded-sm bg-chip" />
        <span className="h-3 w-3 rounded-sm bg-border" />
      </div>

      {top === "card" && (
        <div
          className={cn(
            "flex min-h-[28%] flex-col gap-[5px] rounded-[9px] p-[9px]",
            block === "deep" ? "bg-deep" : "bg-primary"
          )}
        >
          <span className="h-[5px] w-[42%] rounded-sm bg-white/55" />
          <span className="h-2 w-[70%] rounded-sm bg-white/95" />
          <span className="mt-auto h-3 w-[34%] self-end rounded-md bg-accent-light" />
        </div>
      )}
      {top === "ring" && (
        <div className="grid min-h-[36%] place-items-center py-2">
          <div className="grid aspect-square w-[62%] place-items-center rounded-full border-[6px] border-accent-light">
            <span className="aspect-square w-[52%] rounded-full bg-primary" />
          </div>
        </div>
      )}
      {top === "calendar" && (
        <div className="grid grid-cols-7 gap-[3px] py-1">
          {CALENDAR.map((c, i) => (
            <span key={i} className={cn("aspect-square rounded-[3px]", c)} />
          ))}
        </div>
      )}

      <ListRow lead="bg-accent-light" a="w-[70%]" b="w-[45%]" />
      <ListRow lead="bg-chip" a="w-[60%]" b="w-[38%]" />
      <ListRow lead="bg-chip" a="w-[66%]" b="w-[40%]" />
    </div>
  );
}

function WebMock({ hero }: { hero: "split" | "dark" }) {
  return (
    <div className="relative flex aspect-[16/10.5] w-[84%] translate-y-[12%] flex-col overflow-hidden rounded-[10px] border border-border bg-card shadow-[0_22px_40px_-22px_rgba(22,32,27,0.45)]">
      <div className="flex items-center gap-[5px] border-b border-border bg-chip px-[9px] py-[7px]">
        <span className="h-[7px] w-[7px] rounded-full bg-border" />
        <span className="h-[7px] w-[7px] rounded-full bg-border" />
        <span className="h-[7px] w-[7px] rounded-full bg-border" />
        <span className="ml-2 h-[9px] max-w-[46%] flex-1 rounded-[5px] bg-card" />
      </div>
      <div className="flex items-center justify-between px-2.5 py-[7px]">
        <span className="h-1.5 w-[18%] rounded-sm bg-foreground/75" />
        <span className="flex gap-1.5">
          <span className="h-1 w-[18px] rounded-sm bg-border" />
          <span className="h-1 w-[18px] rounded-sm bg-border" />
          <span className="h-1 w-[18px] rounded-sm bg-border" />
          <span className="h-[9px] w-[26px] rounded-[3px] bg-primary" />
        </span>
      </div>

      {hero === "split" ? (
        <div className="grid flex-1 grid-cols-[1.1fr_1fr] gap-2.5 px-2.5 pb-2.5 pt-1.5">
          <div className="flex flex-col justify-center gap-[5px]">
            <span className="h-[9px] w-[90%] rounded-sm bg-foreground" />
            <span className="h-[9px] w-[70%] rounded-sm bg-foreground" />
            <span className="mt-[3px] h-1 w-[80%] rounded-sm bg-border" />
            <span className="h-1 w-[60%] rounded-sm bg-border" />
            <span className="mt-1 h-[11px] w-[40%] rounded bg-primary" />
          </div>
          <div className="grid grid-cols-2 gap-1 rounded-[7px] bg-accent-light p-1.5">
            <span className="rounded bg-white/70" />
            <span className="rounded bg-white/45" />
            <span className="rounded bg-white/45" />
            <span className="rounded bg-white/70" />
          </div>
        </div>
      ) : (
        <div className="relative mx-2.5 mb-2.5 mt-1 flex flex-1 flex-col justify-end gap-[5px] overflow-hidden rounded-[7px] bg-deep p-2.5">
          <span className="absolute -right-[10%] -top-[30%] aspect-square w-[60%] rounded-full border-8 border-deep-line" />
          <span className="absolute right-[6%] top-[10%] aspect-square w-[30%] rounded-full border-[6px] border-primary" />
          <span className="relative h-[9px] w-[62%] rounded-sm bg-deep-fg" />
          <span className="relative h-[9px] w-[44%] rounded-sm bg-deep-fg" />
          <span className="relative mt-1 h-2.5 w-[28%] rounded bg-accent-light" />
        </div>
      )}
    </div>
  );
}

export function ProductMock({ config }: { config: MockConfig }) {
  return config.kind === "phone" ? (
    <PhoneMock top={config.top} block={config.block} />
  ) : (
    <WebMock hero={config.hero} />
  );
}
