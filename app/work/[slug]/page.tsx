import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/pages/Breadcrumbs";
import { SubpageHeader } from "@/components/pages/SubpageHeader";
import { Chips, CtaBand, Eyebrow, H2, LinkPills, WorkCard } from "@/components/pages/parts";
import { Footer } from "@/components/sections/Footer";
import { landingPages, landingPath } from "@/data/landings";
import { projects, releaseId, releaseType } from "@/data/projects";
import { PERSON_ID, WEBSITE_ID, abs, breadcrumbLd, clip, graph, pageMetadata, type Crumb } from "@/lib/seo";
import { renderBoldHeading } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

const find = (slug: string) => {
  const index = projects.findIndex((p) => p.slug === slug);
  return index < 0 ? null : { p: projects[index], index };
};

// Titles stay within 60 characters: the "Case Study" suffix is dropped for
// long project names.
const titleFor = (name: string) => {
  const long = `${name} Case Study | Aqeel Ahmad`;
  return long.length <= 60 ? long : `${name} | Aqeel Ahmad`;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const hit = find((await params).slug);
  if (!hit) return {};
  const { p } = hit;
  return pageMetadata({
    title: titleFor(p.title),
    description: clip(p.description),
    path: `/work/${p.slug}`,
    keywords: p.technologies,
    type: "article",
  });
}

export default async function WorkPage({ params }: Props) {
  const hit = find((await params).slug);
  if (!hit) notFound();
  const { p, index } = hit;
  const path = `/work/${p.slug}`;
  const type = releaseType(p);
  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "Work", path: "/work" },
    { name: p.title, path },
  ];
  const related = landingPages
    .filter((l) => l.projectSlugs.includes(p.slug))
    .map((l) => ({ href: landingPath(l), label: l.label }));
  // Neighbours in the ledger, wrapping at both ends.
  const prev = projects[(index + projects.length - 1) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const more = projects
    .filter((o) => o.slug !== p.slug && releaseType(o) === type && o.slug !== prev.slug && o.slug !== next.slug)
    .slice(0, 3);

  const ld = graph(
    {
      "@type": "WebPage",
      "@id": `${abs(path)}#webpage`,
      url: abs(path),
      name: titleFor(p.title),
      description: clip(p.description),
      isPartOf: { "@id": WEBSITE_ID },
      mainEntity: { "@id": `${abs(path)}#work` },
      inLanguage: "en",
    },
    {
      "@type": "CreativeWork",
      "@id": `${abs(path)}#work`,
      name: p.title,
      headline: p.title,
      description: p.description,
      url: abs(path),
      genre: `${type} case study`,
      keywords: p.technologies.join(", "),
      creator: { "@id": PERSON_ID },
      author: { "@id": PERSON_ID },
      inLanguage: "en",
    },
    breadcrumbLd(crumbs)
  );

  return (
    <>
      <JsonLd data={ld} />
      <SubpageHeader />
      <main>
        <article>
          <header className="relative overflow-hidden border-b border-border">
            <div className="hero-grid absolute inset-0" aria-hidden="true" />
            <div className="relative wrap pb-[clamp(40px,5vw,72px)] pt-4">
              <Breadcrumbs crumbs={crumbs} />
              <div className="mt-[clamp(20px,4vw,48px)] flex flex-col items-start gap-5">
                <Eyebrow>
                  {releaseId(index)} · {type} · {p.period}
                </Eyebrow>
                <h1 className="max-w-[22ch] font-heading text-[clamp(34px,5.4vw,68px)] font-bold leading-[1.02] tracking-[-0.04em]">
                  {p.title}
                </h1>
                <span className="font-mono text-xs font-medium uppercase leading-[1.4] tracking-[0.14em] text-muted-foreground">
                  {p.role} · {p.company}
                </span>
                <p className="max-w-[68ch] text-[clamp(17px,1.5vw,20px)] leading-[1.65] text-ink2">{p.description}</p>
              </div>
            </div>
          </header>

          <div className="wrap section-y grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
            <div className="flex flex-col gap-10">
              {p.highlights.length > 0 && (
                <section className="flex flex-col gap-5">
                  <H2>What I built.</H2>
                  <ul className="flex flex-col">
                    {p.highlights.map((h) => {
                      const b = renderBoldHeading(h);
                      return (
                        <li
                          key={h}
                          className="flex items-start gap-3.5 border-t border-border py-4 text-[16.5px] leading-[1.65] text-ink2"
                        >
                          <span className="mt-[11px] h-1.5 w-1.5 flex-none bg-primary" aria-hidden="true" />
                          <span>
                            {b ? (
                              <>
                                <strong className="font-semibold text-foreground">{b.heading}:</strong> {b.body}
                              </>
                            ) : (
                              h
                            )}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              )}

              {p.impacts.length > 0 && (
                <section className="flex flex-col gap-4 rounded-[14px] bg-primary px-6 py-7 text-primary-foreground sm:px-8">
                  <h2 className="font-mono text-[11.5px] font-semibold uppercase leading-[1.4] tracking-[0.18em]">
                    Outcome
                  </h2>
                  <ul className="flex flex-col gap-3">
                    {p.impacts.map((imp) => (
                      <li key={imp} className="font-heading text-[19px] font-semibold leading-[1.4]">
                        {imp}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            <aside className="flex flex-col gap-8">
              <section className="flex flex-col gap-3">
                <h2 className="label-mono text-[11.5px] text-muted-foreground">Stack</h2>
                <Chips items={p.technologies} />
              </section>
              {(p.liveUrl || p.githubUrl) && (
                <section className="flex flex-col gap-3">
                  <h2 className="label-mono text-[11.5px] text-muted-foreground">Links</h2>
                  <div className="flex flex-wrap gap-2.5">
                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center rounded-lg border border-border px-4 text-[15px] font-semibold transition-colors hover:border-foreground"
                      >
                        View project ↗
                      </a>
                    )}
                    {p.githubUrl && (
                      <a
                        href={p.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center rounded-lg border border-border px-4 text-[15px] font-semibold transition-colors hover:border-foreground"
                      >
                        View code ↗
                      </a>
                    )}
                  </div>
                </section>
              )}
              {related.length > 0 && (
                <section className="flex flex-col gap-3">
                  <h2 className="label-mono text-[11.5px] text-muted-foreground">Related services</h2>
                  <LinkPills links={related} />
                </section>
              )}
            </aside>
          </div>
        </article>

        <nav aria-label="More case studies" className="border-t border-border bg-tint">
          <div className="wrap section-y flex flex-col gap-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link
                href={`/work/${prev.slug}`}
                className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold transition-colors hover:text-accent-deep"
              >
                <span aria-hidden="true">←</span> {prev.title}
              </Link>
              <Link
                href={`/work/${next.slug}`}
                className="inline-flex min-h-11 items-center gap-2 text-right text-[15px] font-semibold transition-colors hover:text-accent-deep"
              >
                {next.title} <span aria-hidden="true">→</span>
              </Link>
            </div>
            {more.length > 0 && (
              <>
                <H2>More {type === "Open source" ? "open source" : type.toLowerCase()} work.</H2>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {more.map((o) => (
                    <WorkCard key={o.slug} p={o} />
                  ))}
                </div>
              </>
            )}
            <LinkPills links={[{ href: "/work", label: `All ${projects.length} case studies` }]} />
          </div>
        </nav>

        <CtaBand
          title="Build something like this."
          text="Book a free 20 minute discovery call. Tell me what you are building and you will leave with a clear read on scope, stack and cost."
        />
      </main>
      <Footer />
    </>
  );
}
