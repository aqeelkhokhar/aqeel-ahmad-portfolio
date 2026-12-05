import { landingPath, regionPages, servicePages } from "@/data/landings";
import { personalInfo } from "@/data/personal";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { abs } from "@/lib/seo";

export const dynamic = "force-static";

// Plain-text site summary for AI assistants and answer engines (llms.txt).
export function GET() {
  const lines = [
    `# ${personalInfo.name}`,
    "",
    `> ${personalInfo.metaDescription}`,
    "",
    `${personalInfo.name} is a senior mobile app and full-stack web developer based in ${personalInfo.location} (GMT+5), working remotely with clients in the Gulf, Europe and North America. Contact: ${personalInfo.email}. Booking: ${personalInfo.bookingUrl}`,
    "",
    "## Services",
    `- [Mobile app development](${abs("/mobile")}): iOS and Android apps in React Native, Expo and Flutter`,
    `- [Web and frontend development](${abs("/frontend")}): React, Next.js and TypeScript`,
    ...servicePages.map((p) => `- [${p.label}](${abs(landingPath(p))}): ${p.metaDescription}`),
    "",
    "## Markets",
    ...regionPages.map((p) => `- [${p.label}](${abs(landingPath(p))}): ${p.metaDescription}`),
    "",
    "## Engagements and rates (remote)",
    ...services.map((s) => `- ${s.title}: ${s.price}, ${s.unit?.toLowerCase()}. ${s.pitch}`),
    "",
    "## Case studies",
    ...projects.map((p) => `- [${p.title}](${abs(`/work/${p.slug}`)}): ${p.description}`),
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
