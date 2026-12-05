import { Download, Globe2, Package, Rocket, Smartphone, Store } from "lucide-react";
import type { Achievement } from "./types";

// Proof of shipping tiles. Store figures were rechecked on 2026-12-05.
export const achievements: Achievement[] = [
  {
    metric: "20+",
    title: "Products shipped",
    description:
      "Mobile apps, web platforms, admin dashboards, headless CMS builds and open source libraries, in production since 2020.",
    icon: Rocket,
  },
  {
    metric: "3",
    title: "Stores covered end-to-end",
    description:
      "Shipped and maintained apps across Apple App Store, Google Play and Huawei AppGallery, with a focus on store compliance and release reliability.",
    icon: Globe2,
  },
  {
    metric: "2,000+",
    title: "People on platforms I built",
    description:
      "Admin dashboards and CMS platforms in daily use by hospital staff, built with React and TypeScript and kept stable release after release.",
    icon: Smartphone,
  },
  {
    metric: "10K+",
    title: "Downloads on a consumer VPN app",
    description:
      "A React Native VPN app on Google Play, with cross platform analytics and subscription stability restored for production releases.",
    icon: Download,
  },
  {
    metric: "12",
    title: "Apps live on Google Play today",
    description:
      "Production apps across healthcare, fintech, VPN, real estate and education, available to download now.",
    icon: Store,
  },
  {
    metric: "34",
    title: "Releases of my open source library on npm",
    description:
      "react-native-highlight-text-view, a native text input with inline highlighting for iOS and Android, MIT licensed.",
    icon: Package,
  },
];
