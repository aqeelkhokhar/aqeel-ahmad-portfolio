import type { LucideIcon } from "lucide-react";

export type PersonalInfo = {
  name: string;
  title: string;
  tagline: string;
  /** Canonical production URL — single source for metadata, sitemap, robots and JSON-LD. */
  siteUrl: string;
  /** <title> tag, front-loaded with the roles we want to rank for. */
  metaTitle: string;
  /** Meta description, ~155 characters for full display in Google. */
  metaDescription: string;
  /** Hero headline, one array entry per display line. */
  heroHeadline: string[];
  /** Short hero paragraph (the tagline is long-form for SEO/meta). */
  heroIntro: string;
  /** "What you get" bullets used in the About section. */
  highlights: string[];
  summary: string[];
  email: string;
  countryCode: string;
  phone: string;
  location: string;
  availability: string;
  resumeLink: string;
  profileImage: string;
  bookingUrl: string;
};

export type Stat = {
  value: string;
  label: string;
  icon: LucideIcon;
};

export type Service = {
  title: string;
  /** Headline figure, for example "$1,500" or "Flexible". */
  price?: string;
  /** Mono line under the price, for example "Per month". */
  unit?: string;
  /** Booking button label for this engagement. */
  cta: string;
  pitch: string;
  deliverables: string[];
  timeline: string;
  icon: LucideIcon;
  featured?: boolean;
};

export type Skill = {
  category: string;
  icon: LucideIcon;
  items: string[];
};

export type Job = {
  title: string;
  company: string;
  location: string;
  type: string;
  period: string;
  current?: boolean;
  bullets: string[];
  logo?: string;
};

export type Project = {
  slug: string;
  title: string;
  period: string;
  description: string;
  highlights: string[];
  impacts: string[];
  technologies: string[];
  role: string;
  company: string;
  image?: string;
  images?: string[];
  liveUrl?: string;
  githubUrl?: string;
  caseStudyUrl?: string;
  featured?: boolean;
  /** One-line outcome shown on the featured card. Falls back to impacts[0]. */
  result?: string;
};

export type Achievement = {
  metric: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export type Certificate = {
  name: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  logo?: string;
};

export type EducationItem = {
  institution: string;
  degree: string;
  field?: string;
  period: string;
  logo?: string;
};

export type SocialLink = {
  name: string;
  href: string;
  icon: LucideIcon;
  label: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company?: string;
  avatar?: string;
  linkedinUrl?: string;
};

export type ProcessStep = {
  title: string;
  duration: string;
  body: string;
};

export type ShipItem = {
  label: string;
  text: string;
  /** Ledger filter this cell jumps to, when it maps to one. */
  filter?: "Mobile" | "Web";
  /** Service page this cell links to, when it has no ledger filter. */
  href?: string;
};

export type ProofCard = {
  source: string;
  head: string;
  text: string;
  /** External proof link, or a project slug to open its case study. */
  href?: string;
  projectSlug?: string;
};

export type NavItem = {
  id: string;
  label: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};
