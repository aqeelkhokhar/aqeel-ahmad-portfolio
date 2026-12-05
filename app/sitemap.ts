import type { MetadataRoute } from "next";
import { landingPages, landingPath } from "@/data/landings";
import { projects } from "@/data/projects";
import { abs } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const entry = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: path === "/" ? `${abs("/")}/` : abs(path),
    lastModified,
    changeFrequency: "monthly",
    priority,
  });

  return [
    entry("/", 1),
    entry("/mobile", 0.9),
    entry("/frontend", 0.9),
    entry("/services", 0.9),
    ...landingPages.map((p) => entry(landingPath(p), 0.8)),
    entry("/work", 0.8),
    ...projects.map((p) => entry(`/work/${p.slug}`, 0.6)),
  ];
}
