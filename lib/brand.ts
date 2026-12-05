import { personalInfo } from "@/data/personal";

const host = new URL(personalInfo.siteUrl).host.replace(/^www\./, "");

// Mono line under the name in the header and footer. It shows the site's own
// domain once `siteUrl` points at a custom one; on a platform subdomain it
// falls back to the role line, so the page never advertises a host it is not
// served from.
export const brandLabel = /\.vercel\.app$/.test(host) ? "Mobile · Full-stack" : host;
