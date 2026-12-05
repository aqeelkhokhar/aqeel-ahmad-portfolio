import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingView } from "@/components/pages/LandingView";
import { findLanding, landingPath, servicePages } from "@/data/landings";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => servicePages.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = findLanding("service", (await params).slug);
  if (!page) return {};
  return pageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: landingPath(page),
    keywords: page.keywords,
  });
}

export default async function ServicePage({ params }: Props) {
  const page = findLanding("service", (await params).slug);
  if (!page) notFound();
  return <LandingView page={page} />;
}
