"use client";

import { useEffect } from "react";

// Channel and contact tracking on the free Vercel Web Analytics plan, with no
// cookies. Custom events need a paid plan, so each signal is sent as a virtual
// page view instead and shows up in the Pages panel:
//   /from/<source>  a visit that arrived with ?utm_source= or ?ref=
//   /go/<target>    a click on WhatsApp, email, phone, the booking link or the CV
type SendEvent = { type: string; url: string };
type Va = (command: string, arg?: unknown) => void;

const pending: string[] = [];

export function trackVirtual(path: string) {
  const va = (window as unknown as { va?: Va }).va;
  if (!va) return;
  pending.push(path);
  va("pageview", {});
}

function targetOf(href: string): string | null {
  if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href)) return "whatsapp";
  if (/^mailto:/i.test(href)) return "email";
  if (/^tel:/i.test(href)) return "phone";
  if (/^https?:\/\/(www\.)?cal\.com\//i.test(href)) return "booking";
  if (/\/(resume\.pdf|cv\/[^?#]+\.pdf)([?#]|$)/i.test(href)) return "cv";
  return null;
}

export function AnalyticsBridge() {
  useEffect(() => {
    const va = (window as unknown as { va?: Va }).va;
    if (!va) return;

    // Rewrites the next page view to the queued virtual path.
    va("beforeSend", (event: SendEvent) => {
      if (event.type !== "pageview" || pending.length === 0) return event;
      return { ...event, url: `${window.location.origin}${pending.shift()}` };
    });

    const params = new URLSearchParams(window.location.search);
    const source = (params.get("utm_source") || params.get("ref") || "")
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, "")
      .slice(0, 24);
    try {
      if (source && !sessionStorage.getItem("va-source")) {
        sessionStorage.setItem("va-source", source);
        trackVirtual(`/from/${source}`);
      }
    } catch {
      // Storage can be blocked; skip channel tracking then.
    }

    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      const target = anchor && targetOf(anchor.href);
      if (target) trackVirtual(`/go/${target}`);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
