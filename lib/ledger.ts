// The release ledger owns its filter and dialog state. Other sections reach
// it through these two window events instead of a shared provider, so they
// stay independent server-friendly leaves.
export const LEDGER_FILTER_EVENT = "ledger:filter";
export const LEDGER_OPEN_EVENT = "ledger:open";

export type LedgerFilter = "All" | "Featured" | "Mobile" | "Web" | "Open source";

/** Apply a filter to the ledger and scroll to it. */
export function showLedger(filter: LedgerFilter) {
  window.dispatchEvent(new CustomEvent<LedgerFilter>(LEDGER_FILTER_EVENT, { detail: filter }));
}

/** Open the case study dialog for one release. */
export function openRelease(slug: string) {
  window.dispatchEvent(new CustomEvent<string>(LEDGER_OPEN_EVENT, { detail: slug }));
}
