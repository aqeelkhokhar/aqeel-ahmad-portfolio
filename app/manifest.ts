import type { MetadataRoute } from "next";
import { personalInfo } from "@/data/personal";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${personalInfo.name} · Mobile App and Web Developer`,
    short_name: personalInfo.name,
    description: personalInfo.metaDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#f8f8f5",
    theme_color: "#1E6B56",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
