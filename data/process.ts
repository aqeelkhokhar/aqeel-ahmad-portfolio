import type { ProcessStep } from "./types";

// "How it works" strip. Every step restates a promise already made in
// data/services.ts, so the two must stay in step.
export const processSteps: ProcessStep[] = [
  {
    title: "Discovery call",
    duration: "20 minutes, free",
    body: "We talk through your product, your deadline and your team. You leave with a clear read on scope either way.",
  },
  {
    title: "Written scope",
    duration: "Before any work starts",
    body: "You get a written scope, an estimate and milestones, so the price and the plan are agreed up front.",
  },
  {
    title: "Build in milestones",
    duration: "2 to 12 weeks",
    body: "I deliver inside your repository and the tools your team already uses, one agreed milestone at a time.",
  },
  {
    title: "Release and warranty",
    duration: "Launch plus 2 weeks",
    body: "CI/CD, code signing and the store release are handled, followed by a 2 week post launch warranty.",
  },
];
