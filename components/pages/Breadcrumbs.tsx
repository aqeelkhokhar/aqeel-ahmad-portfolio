import Link from "next/link";
import type { Crumb } from "@/lib/seo";

// Visible breadcrumb trail. The matching BreadcrumbList JSON-LD is emitted by
// the page from the same array.
export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 font-mono text-[11.5px] font-medium uppercase leading-[1.4] tracking-[0.12em] text-muted-foreground">
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={c.path} className="inline-flex items-center gap-2">
              {last ? (
                <span aria-current="page" className="inline-flex min-h-11 items-center text-foreground">
                  {c.name}
                </span>
              ) : (
                <>
                  <Link href={c.path} className="inline-flex min-h-11 items-center transition-colors hover:text-primary">
                    {c.name}
                  </Link>
                  <span aria-hidden="true">/</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
