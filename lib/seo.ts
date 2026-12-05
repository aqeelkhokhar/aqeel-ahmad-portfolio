import type { Metadata } from "next";
import { personalInfo } from "@/data/personal";

export const SITE_URL = personalInfo.siteUrl;
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** Absolute URL for a root-relative path. */
export const abs = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;

const OG_IMAGE = {
  url: "/og/og.png",
  width: 1200,
  height: 630,
  alt: `${personalInfo.name}, senior mobile app and web developer`,
};

// Per-page metadata. A child `openGraph` object replaces the parent one in
// Next.js, so every page goes through this helper to keep the share image,
// site name and Twitter card instead of silently dropping them.
export function pageMetadata({
  title,
  description,
  path,
  keywords,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "profile" | "article";
}): Metadata {
  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      type,
      siteName: `${personalInfo.name} · Portfolio`,
      locale: "en_US",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

/** Trims copy to a meta description length without cutting a word. */
export function clip(text: string, max = 158) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.]$/, "")}.`;
}

export type Crumb = { name: string; path: string };

export const breadcrumbLd = (crumbs: Crumb[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.name,
    item: abs(c.path),
  })),
});

// Markets the site targets. Feeds `areaServed` on every Service node.
export const AREA_SERVED = [
  "United Arab Emirates",
  "Saudi Arabia",
  "Qatar",
  "Kuwait",
  "Bahrain",
  "Oman",
  "United Kingdom",
  "Germany",
  "Netherlands",
  "France",
  "Ireland",
  "Sweden",
  "Switzerland",
  "United States",
  "Canada",
].map((name) => ({ "@type": "Country", name }));

export const graph = (...nodes: Array<object | null | undefined | false>) => ({
  "@context": "https://schema.org",
  "@graph": nodes.filter(Boolean),
});
