import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingView } from "@/components/pages/LandingView";
import { findLanding, landingPath, regionPages } from "@/data/landings";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => regionPages.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = findLanding("region", (await params).slug);
  if (!page) return {};
  return pageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: landingPath(page),
    keywords: page.keywords,
  });
}

export default async function RegionPage({ params }: Props) {
  const page = findLanding("region", (await params).slug);
  if (!page) notFound();
  return <LandingView page={page} />;
}
