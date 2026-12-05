import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/pages/Breadcrumbs";
import { SubpageHeader } from "@/components/pages/SubpageHeader";
import { CtaBand, Eyebrow, H2, WorkCard } from "@/components/pages/parts";
import { Footer } from "@/components/sections/Footer";
import { projects, releaseType, type ReleaseType } from "@/data/projects";
import { WEBSITE_ID, abs, breadcrumbLd, graph, pageMetadata, type Crumb } from "@/lib/seo";

const title = "Case Studies: Mobile Apps and Web Platforms | Aqeel Ahmad";
const description = `${projects.length} case studies from a senior mobile and full-stack engineer: React Native and Flutter apps, Next.js platforms, admin dashboards and CMS builds in production.`;

export const metadata = pageMetadata({ title, description, path: "/work" });

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Work", path: "/work" },
];

const groups: { type: ReleaseType; heading: string }[] = [
  { type: "Mobile", heading: "Mobile apps." },
  { type: "Web", heading: "Web platforms, dashboards and CMS." },
  { type: "Open source", heading: "Open source." },
];

export default function WorkIndex() {
  const ld = graph(
    {
      "@type": "CollectionPage",
      "@id": `${abs("/work")}#webpage`,
      url: abs("/work"),
      name: title,
      description,
      isPartOf: { "@id": WEBSITE_ID },
      inLanguage: "en",
    },
    {
      "@type": "ItemList",
      numberOfItems: projects.length,
      itemListElement: projects.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.title,
        url: abs(`/work/${p.slug}`),
      })),
    },
    breadcrumbLd(crumbs)
  );

  return (
    <>
      <JsonLd data={ld} />
      <SubpageHeader />
      <main>
        <section className="relative overflow-hidden border-b border-border">
          <div className="hero-grid absolute inset-0" aria-hidden="true" />
          <div className="relative wrap pb-[clamp(48px,6vw,80px)] pt-4">
            <Breadcrumbs crumbs={crumbs} />
            <div className="mt-[clamp(20px,4vw,48px)] flex flex-col items-start gap-6">
              <Eyebrow>Work · {projects.length} releases since 2020</Eyebrow>
              <h1 className="max-w-[20ch] font-heading text-[clamp(36px,6vw,76px)] font-bold leading-[1] tracking-[-0.04em]">
                Case studies: mobile apps and web platforms.
              </h1>
              <p className="max-w-[68ch] text-[clamp(17px,1.5vw,20px)] leading-[1.65] text-ink2">
                Every product I have shipped, on record. Real client work in production, with client
                names withheld where contracts require it. Open any entry for the scope, the stack
                and the outcome.
              </p>
            </div>
          </div>
        </section>

        {groups.map((g, i) => {
          const list = projects.filter((p) => releaseType(p) === g.type);
          return (
            <section key={g.type} className={i % 2 ? "bg-tint" : undefined}>
              <div className="wrap section-y flex flex-col gap-8">
                <div className="flex flex-col gap-3">
                  <Eyebrow>
                    {g.type} · {list.length} releases
                  </Eyebrow>
                  <H2>{g.heading}</H2>
                </div>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {list.map((p) => (
                    <WorkCard key={p.slug} p={p} />
                  ))}
                </div>
              </div>
            </section>
          );
        })}

        <CtaBand
          title="Ship yours next."
          text="The fastest way to start is a 20 minute discovery call. It is free, zero pressure, and you leave with a clear read on scope either way."
        />
      </main>
      <Footer />
    </>
  );
}
