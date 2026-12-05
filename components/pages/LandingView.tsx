import { JsonLd } from "@/components/JsonLd";
import { RevealObserver } from "@/components/motion/RevealObserver";
import { Reveal } from "@/components/motion/Reveal";
import { Footer } from "@/components/sections/Footer";
import { landingPages, landingPath, type LandingPage } from "@/data/landings";
import { personalInfo } from "@/data/personal";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { AREA_SERVED, PERSON_ID, WEBSITE_ID, abs, breadcrumbLd, graph, type Crumb } from "@/lib/seo";
import { Breadcrumbs } from "./Breadcrumbs";
import { SubpageHeader } from "./SubpageHeader";
import { Chips, CtaBand, Eyebrow, FaqList, H2, LinkPills, ProofGrid, SquareList, WorkCard } from "./parts";

// Offers shown in the Service JSON-LD: only engagements with a published price.
const offers = services
  .filter((s) => s.price?.startsWith("$"))
  .map((s) => ({
    "@type": "Offer",
    name: s.title,
    description: s.pitch,
    price: s.price!.replace(/[$,]/g, ""),
    priceCurrency: "USD",
    url: abs("/#services"),
  }));

export function LandingView({ page }: { page: LandingPage }) {
  const path = landingPath(page);
  const isService = page.kind === "service";
  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: page.label, path },
  ];
  const work = page.projectSlugs
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const related = page.related
    .map((slug) => landingPages.find((l) => l.slug === slug))
    .filter((l): l is LandingPage => Boolean(l))
    .map((l) => ({ href: landingPath(l), label: l.label }));

  const ld = graph(
    {
      "@type": "WebPage",
      "@id": `${abs(path)}#webpage`,
      url: abs(path),
      name: page.metaTitle,
      description: page.metaDescription,
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": `${abs(path)}#service` },
      inLanguage: "en",
    },
    {
      "@type": "Service",
      "@id": `${abs(path)}#service`,
      name: page.headline.replace(/\.$/, ""),
      serviceType: page.serviceType,
      description: page.metaDescription,
      url: abs(path),
      provider: { "@id": PERSON_ID },
      areaServed: AREA_SERVED,
      offers,
    },
    breadcrumbLd(crumbs),
    {
      "@type": "FAQPage",
      "@id": `${abs(path)}#faq`,
      mainEntity: page.faq.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    }
  );

  return (
    <>
      <JsonLd data={ld} />
      <RevealObserver />
      <SubpageHeader />
      <main>
        <section className="relative overflow-hidden border-b border-border">
          <div className="hero-grid absolute inset-0" aria-hidden="true" />
          <div className="relative wrap pb-[clamp(48px,6vw,80px)] pt-4">
            <Breadcrumbs crumbs={crumbs} />
            <div className="mt-[clamp(20px,4vw,48px)] flex flex-col items-start gap-6">
              <Eyebrow>{page.eyebrow}</Eyebrow>
              <h1 className="max-w-[20ch] font-heading text-[clamp(36px,6vw,76px)] font-bold leading-[1] tracking-[-0.04em]">
                {page.headline}
              </h1>
              <p className="max-w-[68ch] text-[clamp(17px,1.5vw,20px)] leading-[1.65] text-ink2">{page.intro}</p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={personalInfo.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] items-center rounded-[10px] bg-primary px-6 text-[16.5px] font-semibold leading-none text-primary-foreground transition-colors hover:bg-foreground"
                >
                  Book a free 20 minute call
                </a>
                <a
                  href="/#services"
                  className="inline-flex min-h-[52px] items-center rounded-[10px] border border-border bg-card px-6 text-[16.5px] font-semibold leading-none transition-colors hover:border-foreground"
                >
                  See engagements and rates
                </a>
              </div>
            </div>
            <div className="mt-[clamp(36px,5vw,64px)]">
              <ProofGrid items={page.proof} />
            </div>
          </div>
        </section>

        {page.sections.map((s, i) => (
          <section key={s.title} className={i % 2 === 0 ? "bg-card" : "bg-tint"}>
            <div className="wrap section-y grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
              <Reveal>
                <div className="flex flex-col gap-4">
                  <H2>{s.title}</H2>
                  {s.body && <p className="max-w-[40ch] text-lg leading-[1.6] text-muted-foreground">{s.body}</p>}
                </div>
              </Reveal>
              <Reveal>
                <SquareList items={s.points} />
                {i === 0 && (
                  <div className="mt-8 flex flex-col gap-3">
                    <span className="label-mono text-[11.5px] text-muted-foreground">Stack</span>
                    <Chips items={page.stack} />
                  </div>
                )}
              </Reveal>
            </div>
          </section>
        ))}

        <section className="border-y border-border">
          <div className="wrap section-y flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <Eyebrow>
                {isService ? "Case studies" : "Relevant work"} · {work.length} of {projects.length} releases
              </Eyebrow>
              <H2>{isService ? "Shipped work for this service." : "Work that matches this market."}</H2>
              <p className="max-w-[60ch] text-lg leading-[1.6] text-muted-foreground">
                Real products in production, with client names withheld where contracts require it.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {work.map((p) => (
                <WorkCard key={p.slug} p={p} />
              ))}
            </div>
            <LinkPills links={[{ href: "/work", label: `All ${projects.length} case studies` }]} />
          </div>
        </section>

        <section className="bg-tint">
          <div className="wrap section-y grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
            <div className="flex flex-col gap-4">
              <Eyebrow>FAQ · {page.faq.length} questions</Eyebrow>
              <H2>Questions before you book.</H2>
            </div>
            <FaqList items={page.faq} />
          </div>
        </section>

        <section>
          <div className="wrap flex flex-col gap-5 py-[clamp(40px,5vw,64px)]">
            <span className="label-mono text-[11.5px] text-muted-foreground">Related</span>
            <LinkPills links={[...related, { href: "/services", label: "All services" }]} />
          </div>
        </section>

        <CtaBand
          title="Ship yours next."
          text="The fastest way to start is a 20 minute discovery call. It is free, zero pressure, and you leave with a clear read on scope either way."
        />
      </main>
      <Footer />
    </>
  );
}
