import type { ShipItem } from "./types";

// "What I ship" strip under the hero. Cells with a filter jump to the release
// ledger with that filter applied, and show the live count from the ledger.
export const shipItems: ShipItem[] = [
  {
    label: "Mobile apps",
    text: "React Native, Expo and Flutter, live on the App Store, Google Play and AppGallery",
    filter: "Mobile",
  },
  {
    label: "Web platforms",
    text: "Next.js and React, bilingual English and Arabic",
    filter: "Web",
  },
  {
    label: "Admin dashboards",
    text: "Role based panels, analytics and CRM workflows",
    href: "/services/admin-dashboard-development",
  },
  {
    label: "Headless CMS",
    text: "Content systems that staff publish from",
    href: "/services/headless-cms-development",
  },
  {
    label: "Backend APIs",
    text: "NestJS and PostgreSQL with payments and real time features",
    href: "/services/backend-api-development",
  },
  { label: "AI features", text: "Assistants and generative features inside production apps" },
];
