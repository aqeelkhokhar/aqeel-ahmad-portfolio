import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/pages/Breadcrumbs";
import { SubpageHeader } from "@/components/pages/SubpageHeader";
import { CtaBand, Eyebrow, H2 } from "@/components/pages/parts";
import { Footer } from "@/components/sections/Footer";
import { landingPath, regionPages, servicePages, type LandingPage } from "@/data/landings";
import { services, servicesNote } from "@/data/services";
import { tracks } from "@/data/tracks";
import { WEBSITE_ID, abs, breadcrumbLd, graph, pageMetadata, type Crumb } from "@/lib/seo";

const title = "Mobile App and Web Development Services | Aqeel Ahmad";
const description =
  "Mobile app, web, headless CMS, admin dashboard and backend API development by a senior engineer. Fixed-scope projects, monthly from $1,500 or $20 per hour.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/services",
  keywords: [
    "mobile app development services",
    "web development services",
    "hire app developer",
    "headless CMS development",
    "admin dashboard development",
    "freelance full stack developer",
  ],
});

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
];

const hubs = [
  {
    href: tracks.mobile.path,
    label: "Mobile app development",
    text: "iOS and Android apps in React Native, Expo and Flutter, from first commit to store release.",
  },
  {
    href: tracks.frontend.path,
    label: "Web and frontend development",
    text: "React, Next.js and TypeScript frontends, dashboards and CMS platforms that teams rely on.",
  },
];

const Card = ({ href, label, text }: { href: string; label: string; text: string }) => (
  <Link
    href={href}
    className="group flex h-full flex-col gap-2.5 rounded-[14px] border border-border bg-card p-6 transition-colors hover:border-primary"
  >
    <h3 className="font-heading text-[21px] font-semibold leading-[1.2] tracking-[-0.02em]">{label}</h3>
    <p className="flex-1 text-[15px] leading-[1.6] text-muted-foreground">{text}</p>
    <span className="text-[15px] font-semibold text-accent-deep">
      Learn more <span aria-hidden="true">→</span>
    </span>
  </Link>
);

const toCard = (p: LandingPage) => ({ href: landingPath(p), label: p.label, text: p.metaDescription });

export default function ServicesIndex() {
  const all = [...hubs, ...servicePages.map(toCard)];
  const ld = graph(
    {
      "@type": "CollectionPage",
      "@id": `${abs("/services")}#webpage`,
      url: abs("/services"),
      name: title,
      description,
      isPartOf: { "@id": WEBSITE_ID },
      inLanguage: "en",
    },
    {
      "@type": "ItemList",
      itemListElement: [...all, ...regionPages.map(toCard)].map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.label,
        url: abs(c.href),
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
              <Eyebrow>Services · {all.length} ways I can help</Eyebrow>
              <h1 className="max-w-[20ch] font-heading text-[clamp(36px,6vw,76px)] font-bold leading-[1] tracking-[-0.04em]">
                Mobile app and web development services.
              </h1>
              <p className="max-w-[68ch] text-[clamp(17px,1.5vw,20px)] leading-[1.65] text-ink2">
                One senior engineer for the whole product: the mobile app, the web platform, the CMS
                your team publishes from, the admin dashboard and the API behind them. Pick the
                service that matches what you need built.
              </p>
            </div>
          </div>
        </section>

        <section>
          <div className="wrap section-y flex flex-col gap-8">
            <H2>What I build.</H2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {all.map((c) => (
                <Card key={c.href} {...c} />
              ))}
            </div>
          </div>
        </section>

        <section id="regions" className="scroll-mt-20 bg-tint">
          <div className="wrap section-y flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <Eyebrow>Remote from Lahore · GMT+5</Eyebrow>
              <H2>Where I work with clients.</H2>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {regionPages.map((p) => (
                <Card key={p.slug} {...toCard(p)} />
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="wrap section-y flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <Eyebrow>Engagements · {services.length} ways to work together</Eyebrow>
              <H2>Rates, published.</H2>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {services.map((s) => (
                <div key={s.title} className="flex flex-col gap-2 rounded-[14px] border border-border bg-card p-6">
                  <span className="label-mono text-[11px] text-muted-foreground">{s.timeline}</span>
                  <h3 className="font-heading text-[21px] font-semibold leading-[1.2] tracking-[-0.02em]">{s.title}</h3>
                  <span className="font-heading text-[34px] font-bold leading-none tracking-[-0.035em] text-accent-deep">
                    {s.price}
                  </span>
                  <span className="label-mono text-[11px] text-muted-foreground">{s.unit}</span>
                  <p className="mt-1 text-[15px] leading-[1.6] text-muted-foreground">{s.pitch}</p>
                </div>
              ))}
            </div>
            <p className="max-w-[70ch] text-[15px] leading-[1.6] text-muted-foreground">{servicesNote}</p>
          </div>
        </section>

        <CtaBand
          title="Not sure which one fits?"
          text="Book a free 20 minute discovery call. Tell me what you are building and you will leave with a clear read on scope, stack and cost."
        />
      </main>
      <Footer />
    </>
  );
}
