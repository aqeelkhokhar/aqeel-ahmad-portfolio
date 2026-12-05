import type { ProofCard } from "./types";

// "Proof you can check": every card points at something a visitor can verify.
// Store figures were rechecked on Google Play on 2026-12-05.
export const proofCards: ProofCard[] = [
  {
    source: "Google Play",
    head: "4.9 from 5,800+ reviews",
    text: "A patient app for a Gulf hospital group, 100K+ downloads, built in React Native.",
    projectSlug: "hospital-patient-app",
  },
  {
    source: "Anthropic",
    head: "Claude Certified Architect, Foundations",
    text: "Proctored certification on production agent design, passed September 2026.",
    href: "https://www.credly.com/badges/5d6820a7-0e7c-487a-a475-340a4ee6629b",
  },
  {
    source: "Open source",
    head: "react-native-highlight-text-view",
    text: "Native text input with inline highlighting for iOS and Android. 34 releases on npm, MIT licensed.",
    href: "https://github.com/aqeelkhokhar",
  },
];
