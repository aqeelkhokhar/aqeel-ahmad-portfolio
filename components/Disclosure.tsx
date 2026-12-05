"use client";

import { useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  /** Button label while closed, and while open. Plain nodes (not a render
      function) so server components can use this. */
  closedLabel: ReactNode;
  openLabel: ReactNode;
  children: ReactNode;
  /** Button first (true) or content first (false, the default). */
  buttonFirst?: boolean;
  buttonClassName?: string;
  /** Spacing around the revealed content. Lives inside the collapsing row so
      it takes no room while closed. */
  contentClassName?: string;
  className?: string;
};

// "Show more" disclosure. The content stays in the DOM while closed (the grid
// row collapses to 0fr), so crawlers and find-in-page still see it; `inert`
// keeps it out of the tab order until it opens.
export function Disclosure({
  closedLabel,
  openLabel,
  children,
  buttonFirst,
  buttonClassName,
  contentClassName,
  className,
}: Props) {
  const [open, setOpen] = useState(false);
  const id = useId();

  const button = (
    <button
      type="button"
      aria-expanded={open}
      aria-controls={id}
      onClick={() => setOpen((o) => !o)}
      className={cn("group/disclosure self-start", buttonClassName)}
    >
      {open ? openLabel : closedLabel}
      <span
        aria-hidden="true"
        className={cn("inline-block text-primary transition-transform duration-300", open && "rotate-180")}
      >
        ↓
      </span>
    </button>
  );

  return (
    <div className={cn("flex flex-col", className)}>
      {buttonFirst && button}
      <div id={id} className="collapse-grid" data-open={open} inert={!open}>
        <div>
          <div className={contentClassName}>{children}</div>
        </div>
      </div>
      {!buttonFirst && button}
    </div>
  );
}
