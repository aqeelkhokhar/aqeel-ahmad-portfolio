import { Download, Rocket, Star, Users } from "lucide-react";
import type { Stat } from "./types";

// Hero proof strip: the strongest verifiable numbers go first. Store figures
// were rechecked on Google Play on 2026-12-05.
export const stats: Stat[] = [
  { value: "100K+", label: "Downloads on one patient app", icon: Download },
  { value: "4.9", label: "Google Play rating from 5,800+ reviews", icon: Star },
  { value: "20+", label: "Products shipped across mobile and web", icon: Rocket },
  { value: "7", label: "Engineers led as team lead", icon: Users },
];
