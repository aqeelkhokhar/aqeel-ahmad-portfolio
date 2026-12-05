import { Rocket, Crown, Users, LifeBuoy } from "lucide-react";
import type { Service } from "./types";

export const services: Service[] = [
  {
    title: "Fixed-scope project",
    price: "Flexible",
    unit: "Quoted to your requirements",
    cta: "Get a quote",
    pitch:
      "A clearly scoped build at a fixed price: a feature, an MVP, a marketing site or an admin panel, for mobile or web, shipped with tests and a handover.",
    deliverables: [
      "Written scope, estimate and milestones before any work starts",
      "React Native, Flutter or Next.js build, whichever fits your roadmap",
      "Auth, payments, push notifications, analytics and AI features where needed",
      "CI/CD, crash reporting and store release handled, plus a 2 week post launch warranty",
    ],
    timeline: "2 to 12 weeks",
    icon: Rocket,
    featured: true,
  },
  {
    title: "Part-time engagement",
    price: "$1,500",
    unit: "Per month",
    cta: "Book a part-time call",
    pitch:
      "A senior engineer embedded in your team for about 20 hours a week: architecture, delivery and code review without the full-time hire.",
    deliverables: [
      "Architecture review of your codebase and a 30, 60 and 90 day plan",
      "Sprint leadership, code reviews and mentoring for your engineers",
      "Hands-on delivery on mobile, web and the API behind them",
      "Hiring and technical interview support",
    ],
    timeline: "About 20 hrs per week",
    icon: Crown,
  },
  {
    title: "Full-time engagement",
    price: "$3,000",
    unit: "Per month",
    cta: "Book a full-time call",
    pitch:
      "A senior engineer dedicated to your product full time: architecture, delivery and releases owned end to end, inside your team and your tools.",
    deliverables: [
      "Full time on your roadmap, with a generous overlap with your working hours",
      "Mobile, web and the API behind them, delivered end to end",
      "CI/CD, code signing and store releases owned",
      "Sprint leadership, code reviews and mentoring for your engineers",
    ],
    timeline: "About 40 hrs per week",
    icon: Users,
  },
  {
    title: "Hourly support",
    price: "$20",
    unit: "Per hour",
    cta: "Book hourly support",
    pitch:
      "Pay as you go help for a product that is already live: bug fixes, release rescue, store submissions and CI/CD hardening, with no minimum.",
    deliverables: [
      "Bug fixing, performance work and dependency upgrades",
      "GitHub Actions or Bitrise pipelines, code signing and staged rollouts",
      "App Store, Google Play and Huawei AppGallery submissions",
      "Crash reporting, alerting and runbooks your team can run alone",
    ],
    timeline: "As needed, no minimum",
    icon: LifeBuoy,
  },
];

// Shown under the cards: the published rates cover remote work only.
export const servicesNote =
  "These rates are for remote engagements. For onsite roles with relocation support, salary is agreed case by case based on the benefits and perks on offer.";
