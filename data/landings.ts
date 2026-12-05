import type { FaqItem } from "./types";

// Search landing pages: one per service (/services/<slug>) and one per market
// (/hire/<slug>). Every claim here must already be backed by data/projects.ts,
// data/achievements.ts or data/services.ts; these pages restate verified work
// for a specific search intent, they never introduce new figures.
export type LandingPage = {
  kind: "service" | "region";
  slug: string;
  /** Short name used in menus, breadcrumbs and link lists. */
  label: string;
  /** <title>, 60 characters or fewer. */
  metaTitle: string;
  /** Meta description, 160 characters or fewer. */
  metaDescription: string;
  keywords: string[];
  eyebrow: string;
  /** The page h1. Carries the main search phrase. */
  headline: string;
  intro: string;
  proof: { value: string; label: string }[];
  sections: { title: string; body?: string; points: string[] }[];
  stack: string[];
  projectSlugs: string[];
  faq: FaqItem[];
  /** schema.org serviceType for the Service node. */
  serviceType: string;
  /** Slugs of related landing pages, linked at the bottom. */
  related: string[];
};

export const landingPath = (p: Pick<LandingPage, "kind" | "slug">) =>
  `${p.kind === "service" ? "/services" : "/hire"}/${p.slug}`;

const PRICING_ANSWER =
  "Every engagement starts with a free 20 minute discovery call. A fixed-scope project is quoted to your requirements with a written scope and milestones before any work starts. Ongoing work runs monthly, from $1,500 for a part-time engagement and $3,000 for a full-time one, and hourly support for a live product is $20 per hour with no minimum. These rates are for remote engagements.";

export const servicePages: LandingPage[] = [
  {
    kind: "service",
    slug: "react-native-app-development",
    label: "React Native apps",
    metaTitle: "React Native App Developer for Hire | Aqeel Ahmad",
    metaDescription:
      "Hire a senior React Native developer for iOS and Android. 7+ years, a patient app with 100K+ downloads, native Swift and Kotlin modules, CI/CD and releases.",
    keywords: [
      "React Native developer",
      "hire React Native developer",
      "React Native app development",
      "Expo developer",
      "freelance React Native developer",
      "React Native consultant",
    ],
    eyebrow: "Service · React Native · Expo",
    headline: "React Native app development, from first commit to the stores.",
    intro:
      "I am a senior React Native developer with 7+ years of shipping iOS and Android apps for healthcare, fintech, real estate and VPN products. I own the architecture, the native modules, the release pipeline and the store submission, so you get one engineer who can take the app all the way to production and keep it stable there.",
    proof: [
      { value: "100K+", label: "Downloads on one React Native patient app" },
      { value: "4.9", label: "Google Play rating from 5,800+ reviews" },
      { value: "12", label: "Apps live on Google Play today" },
      { value: "34", label: "npm releases of my open source React Native library" },
    ],
    sections: [
      {
        title: "What you get",
        points: [
          "A React Native or Expo app for iOS and Android in TypeScript, built from a blank repository or rescued from an existing codebase",
          "Payments and identity: Stripe, Apple Pay, Google Pay, Auth0, biometrics and certificate pinning",
          "Real-time features: video visits, chat over WebSockets, push notifications and geofenced attendance",
          "Native modules in Swift and Kotlin when the bridge is not enough, including NFC, Apple HealthKit and Google Fit",
          "English and Arabic interfaces with RTL layouts",
          "CI/CD on GitHub Actions, Bitrise or EAS, code signing, OTA updates and staged rollouts",
        ],
      },
      {
        title: "How the work runs",
        body: "Mobile projects fail at the release, not at the first screen. I plan for the stores from day one.",
        points: [
          "Architecture first: navigation, state, API layer and offline storage agreed before feature work",
          "Crash reporting and analytics wired in early with Sentry, Crashlytics and PostHog",
          "Feature flags and OTA updates so a fix does not wait for a store review",
          "App Store, Google Play and Huawei AppGallery submissions handled end to end",
        ],
      },
    ],
    stack: [
      "React Native",
      "Expo",
      "TypeScript",
      "Redux Toolkit",
      "TanStack Query",
      "MMKV",
      "Swift",
      "Kotlin",
      "Firebase",
      "Stripe",
      "Sentry",
      "GitHub Actions",
    ],
    projectSlugs: [
      "hospital-patient-app",
      "fintech-gifting-app",
      "clinic-group-patient-app",
      "consumer-vpn-app",
      "real-estate-field-agent-crm",
      "nfc-controller",
      "civic-education-app",
      "rn-highlight-text-view",
    ],
    faq: [
      {
        question: "Do you work with Expo or the React Native CLI?",
        answer:
          "Both. Recent apps run on Expo with Expo Router and EAS builds, and older and more native-heavy apps run on the React Native CLI. I recommend one based on the native features your product needs, and I have migrated apps between the two.",
      },
      {
        question: "Can you take over an existing React Native app?",
        answer:
          "Yes. Several of my projects were rescues: restoring broken analytics and subscription flows on a consumer VPN app, and hardening release pipelines on live products. I start with a short audit of the codebase, the crash reports and the release process, then agree a plan with you.",
      },
      {
        question: "Do you write native iOS and Android code?",
        answer:
          "Yes. I write native modules in Swift and Kotlin and bridge them to React Native, for example NFC triggered workflows and health data through Apple HealthKit and Google Fit. I also maintain an open source native text input for React Native that supports the New Architecture.",
      },
      { question: "What does a React Native project cost?", answer: PRICING_ANSWER },
    ],
    serviceType: "React Native mobile app development",
    related: ["flutter-app-development", "backend-api-development", "gulf"],
  },
  {
    kind: "service",
    slug: "flutter-app-development",
    label: "Flutter apps",
    metaTitle: "Flutter App Developer for Hire | Aqeel Ahmad",
    metaDescription:
      "Hire a senior Flutter developer for iOS and Android: telemedicine, healthcare, IoT and booking apps shipped to the App Store and Google Play. From $20 per hour.",
    keywords: [
      "Flutter developer",
      "hire Flutter developer",
      "Flutter app development",
      "freelance Flutter developer",
      "Dart developer",
      "Flutter consultant",
    ],
    eyebrow: "Service · Flutter · Dart",
    headline: "Flutter app development for iOS and Android.",
    intro:
      "I build and maintain Flutter apps in Dart for products that have to pass store review and stay stable in production: telemedicine with video calls, healthcare provider workflows, IoT monitoring and real-time booking with payments. I work at a senior level in both Flutter and React Native, so the recommendation you get is based on your product, not on the only tool I know.",
    proof: [
      { value: "4", label: "Flutter apps in the release ledger" },
      { value: "3", label: "Stores covered: App Store, Google Play, AppGallery" },
      { value: "20+", label: "Products shipped across mobile and web" },
      { value: "7+", label: "Years shipping mobile apps" },
    ],
    sections: [
      {
        title: "What you get",
        points: [
          "A Flutter app for iOS and Android in Dart, new or taken over from another team",
          "Video calling with the Agora SDK for telemedicine and consultation flows",
          "Stripe payments, real-time reservations and direct messaging between users",
          "IoT dashboards with live sensor data, alerts and thresholds on AWS IoT",
          "Authentication with multi-factor support and hardened REST API integration",
          "Store compliance work: target API upgrades, dependency upgrades and build fixes",
        ],
      },
      {
        title: "Where I help most",
        body: "Much of my Flutter work starts with an app that is already live and falling behind.",
        points: [
          "Migrations for Play Store and App Store compliance, including Android API 34",
          "Production bug fixing and release hardening on apps with real users",
          "Getting a stalled app back to a predictable release cadence",
        ],
      },
    ],
    stack: ["Flutter", "Dart", "GetX", "Hive", "Firebase", "Agora SDK", "Stripe", "AWS IoT", "REST APIs"],
    projectSlugs: ["healthcare-provider-app", "telemedicine-app", "iot-air-quality-app", "sports-booking-app"],
    faq: [
      {
        question: "Should my product use Flutter or React Native?",
        answer:
          "Either can be the right call, and I work at a senior level in both. I recommend based on your roadmap, your team skills and your performance needs. On a discovery call you will get a clear, honest read within 20 minutes.",
      },
      {
        question: "Can you fix a Flutter app that was rejected by the store?",
        answer:
          "Yes. I have migrated a telemedicine app for Play Store and App Store compliance, including the Android API 34 target, upgraded its dependencies and fixed the build issues that blocked the release.",
      },
      {
        question: "Do you also build the backend for a Flutter app?",
        answer:
          "Yes. I build NestJS and PostgreSQL APIs with authentication, payments, file uploads and real-time features, so the app and the API can come from one engineer.",
      },
      { question: "What does a Flutter project cost?", answer: PRICING_ANSWER },
    ],
    serviceType: "Flutter mobile app development",
    related: ["react-native-app-development", "backend-api-development", "europe"],
  },
  {
    kind: "service",
    slug: "nextjs-web-development",
    label: "Next.js web apps",
    metaTitle: "Next.js Web Developer for Hire | Aqeel Ahmad",
    metaDescription:
      "Hire a senior Next.js and React developer: marketing sites, patient portals and SaaS frontends with technical SEO, Core Web Vitals and Arabic RTL.",
    keywords: [
      "Next.js developer",
      "hire Next.js developer",
      "React developer",
      "web app development",
      "freelance web developer",
      "full stack web developer",
    ],
    eyebrow: "Service · Next.js · React · TypeScript",
    headline: "Next.js web development, built for speed and search.",
    intro:
      "I build production web platforms with Next.js, React and TypeScript: marketing sites that rank, patient portals that convert and SaaS frontends that teams work in all day. Technical SEO, Core Web Vitals and accessibility are part of the build, not a later phase, and I can deliver the NestJS API behind the frontend as well.",
    proof: [
      { value: "11", label: "Web platforms and sites in the release ledger" },
      { value: "WCAG 2.2 AA", label: "Accessibility checked in CI on every route" },
      { value: "2", label: "Languages per site: English and Arabic with RTL" },
      { value: "2,000+", label: "People on admin and CMS platforms I built" },
    ],
    sections: [
      {
        title: "What you get",
        points: [
          "Next.js App Router frontends with Server Components, SSR and static generation",
          "Technical SEO: metadata, canonical and hreflang tags, sitemaps, JSON-LD and Open Graph images",
          "Core Web Vitals work: critical CSS, image strategy, font pruning and a JavaScript budget per route",
          "Bilingual English and Arabic sites with locale routing and RTL-aware layouts",
          "Forms, tables and data layers with React Hook Form, Zod and TanStack Query",
          "Tests with Playwright, Vitest and React Testing Library, run in CI",
        ],
      },
      {
        title: "Kinds of site I build",
        points: [
          "Marketing and company websites with WhatsApp and email conversion paths",
          "Customer portals with service discovery, branch browsing and booking",
          "SaaS frontends with role-based access, boards, filters and audit views",
          "Storefronts managed in a headless CMS so your team publishes without a developer",
        ],
      },
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Radix UI",
      "next-intl",
      "Zustand",
      "TanStack Query",
      "Sanity",
      "Playwright",
      "Vitest",
    ],
    projectSlugs: [
      "gulf-industrial-website",
      "clinics-patient-portal",
      "sales-crm-platform",
      "gifting-web-storefront",
      "multi-tenant-sales-platform",
      "ai-training-health-platform",
    ],
    faq: [
      {
        question: "Can you build both the frontend and the backend?",
        answer:
          "Yes. I work as a full stack developer: Next.js and React on the frontend, NestJS and PostgreSQL on the backend, with authentication, payments, caching and real-time features included.",
      },
      {
        question: "Will the site be fast and rank well?",
        answer:
          "Performance and technical SEO are built in from the first commit. A bilingual company website I built reached Lighthouse-green Core Web Vitals on mobile with a fully animated, image-rich design, and shipped with structured data, a sitemap, canonical and hreflang tags. Ranking also depends on your content and your links, and I will tell you plainly what the code can and cannot do.",
      },
      {
        question: "Do you build Arabic and right-to-left websites?",
        answer:
          "Yes. Several of my platforms run in English and Arabic with locale routing, RTL-aware layout and typography, and metadata per locale.",
      },
      { question: "What does a web project cost?", answer: PRICING_ANSWER },
    ],
    serviceType: "Next.js web application development",
    related: ["headless-cms-development", "admin-dashboard-development", "north-america"],
  },
  {
    kind: "service",
    slug: "headless-cms-development",
    label: "Headless CMS",
    metaTitle: "Headless CMS Developer: Sanity and Next.js | Aqeel Ahmad",
    metaDescription:
      "Headless CMS development with Sanity and Next.js, plus custom CMS dashboards in React. Your team publishes pages, campaigns and content without a developer.",
    keywords: [
      "headless CMS developer",
      "Sanity developer",
      "Sanity Next.js developer",
      "CMS development",
      "custom CMS developer",
      "content management system developer",
    ],
    eyebrow: "Service · Headless CMS · Sanity",
    headline: "Headless CMS development your team can publish from.",
    intro:
      "A CMS is finished when your team stops asking a developer to change the site. I build headless CMS sites on Sanity with Next.js, where pages are assembled from reusable blocks with validation, and custom CMS dashboards in React for products that need more than pages: campaigns, support inboxes and bilingual content. My main headless platform is Sanity, with some experience of Contentful and Strapi.",
    proof: [
      { value: "21", label: "Management pages in one hospital app CMS" },
      { value: "10", label: "Staff roles under access control in that CMS" },
      { value: "2,000+", label: "People on admin and CMS platforms I built" },
      { value: "2", label: "Content languages: English and Arabic" },
    ],
    sections: [
      {
        title: "What you get",
        points: [
          "Sanity schemas written for your content, with pages built from reusable section blocks",
          "Validation rules for required fields and length limits, so published pages cannot break the layout",
          "GROQ queries and generated TypeScript types shared between the CMS and the Next.js frontend",
          "Custom CMS dashboards in React with list, create and edit flows, image upload and rich text editors",
          "Parallel English and Arabic fields for bilingual products",
          "Role-based access, so each member of staff sees only what they manage",
        ],
      },
      {
        title: "Beyond pages",
        body: "For app teams, the CMS is the control room of the product.",
        points: [
          "Push notification campaigns targeted by audience, with delivery counts",
          "A real-time support inbox over WebSockets",
          "Dashboards with KPI cards and charts",
          "Content modules for blogs, offers, testimonials and landing pages",
        ],
      },
    ],
    stack: ["Sanity", "GROQ", "Sanity TypeGen", "Next.js", "React", "TypeScript", "Ant Design", "Socket.IO", "Chart.js"],
    projectSlugs: ["gifting-web-storefront", "hospital-patient-app-cms", "clinics-admin-crm"],
    faq: [
      {
        question: "Which headless CMS do you work with?",
        answer:
          "Mainly Sanity, where I write the schemas, the validation rules and the GROQ queries myself. I also have some experience with Contentful and Strapi, and I build custom API-first CMS dashboards in React when a product needs workflows that an off-the-shelf CMS does not cover.",
      },
      {
        question: "Can non-technical staff publish without a developer?",
        answer:
          "Yes, that is the goal. On a gifting product storefront the client team publishes pages without code changes, and on a hospital patient app the staff run the whole app from one CMS in English and Arabic.",
      },
      {
        question: "Can you add a CMS to an existing website or app?",
        answer:
          "Yes. I model your existing content, move it into the CMS and connect it to the frontend with typed queries, so the change does not require a rebuild of the product.",
      },
      { question: "What does a CMS project cost?", answer: PRICING_ANSWER },
    ],
    serviceType: "Headless CMS development",
    related: ["nextjs-web-development", "admin-dashboard-development", "europe"],
  },
  {
    kind: "service",
    slug: "admin-dashboard-development",
    label: "Admin dashboards and CRMs",
    metaTitle: "Admin Dashboard and CRM Developer | Aqeel Ahmad",
    metaDescription:
      "Admin dashboard and CRM development in React and Next.js: role-based access, analytics, bookings and audit trails. Platforms used daily by 2,000+ staff.",
    keywords: [
      "admin dashboard developer",
      "CRM developer",
      "React dashboard developer",
      "admin panel development",
      "internal tools developer",
      "SaaS dashboard developer",
    ],
    eyebrow: "Service · Admin dashboards · CRM",
    headline: "Admin dashboards and CRMs that staff use all day.",
    intro:
      "Internal tools carry the business, so they need the same care as the public product. I build admin dashboards, operations panels and CRMs in React and Next.js with role-based access, fast tables, calendar bookings, analytics and audit trails. Platforms I built are in daily use by more than 2,000 hospital staff.",
    proof: [
      { value: "2,000+", label: "People on admin and CMS platforms I built" },
      { value: "22+", label: "Modules in one clinics operations panel" },
      { value: "4", label: "Roles in one attendance admin portal" },
      { value: "WCAG 2.2 AA", label: "Accessibility checked in CI on every route" },
    ],
    sections: [
      {
        title: "What you get",
        points: [
          "Role-based access control from one permission catalogue, enforced on routes, menus, table columns and actions",
          "Server-side paginated tables with search, filters and one-click Excel export",
          "List and board views with drag and drop, multi-select and undo",
          "Bookings on a calendar view, and analytics with Chart.js",
          "Audit trails, tenant provisioning and platform-level admin for multi-tenant SaaS",
          "English and Arabic interfaces with RTL layouts",
        ],
      },
      {
        title: "Built to be trusted",
        points: [
          "Secure sessions: JWT in an HttpOnly cookie with CSRF protection and automatic token refresh",
          "Users only see the modules, columns and actions they are permitted to use",
          "Accessibility and unit tests run in CI with Playwright and Vitest",
          "Error monitoring with Sentry",
        ],
      },
    ],
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "Ant Design",
      "shadcn/ui",
      "Redux Toolkit",
      "TanStack Query",
      "Chart.js",
      "dnd-kit",
      "Playwright",
    ],
    projectSlugs: [
      "clinics-admin-crm",
      "sales-crm-platform",
      "multi-tenant-sales-platform",
      "hospital-attendance-admin-portal",
      "biomedical-operations-web-app",
      "hr-payroll-platform-console",
    ],
    faq: [
      {
        question: "Can you build a custom CRM for my business?",
        answer:
          "Yes. I have built a sales CRM with an outreach pipeline, list and board views and role-based access, a clinics CRM with 22+ modules, and a field agent CRM as a mobile app. A custom CRM fits when your process does not match an off-the-shelf product.",
      },
      {
        question: "Do you build the API behind the dashboard?",
        answer:
          "Yes. I build NestJS and PostgreSQL APIs with authentication, role permissions, rate limiting and Swagger documentation, so the dashboard and the API can come from one engineer.",
      },
      {
        question: "Can the dashboard support several roles and tenants?",
        answer:
          "Yes. My dashboards enforce permissions per role on routes, menus and actions, and I have built platform-level consoles for multi-tenant SaaS with tenant provisioning and audit views.",
      },
      { question: "What does a dashboard project cost?", answer: PRICING_ANSWER },
    ],
    serviceType: "Admin dashboard and CRM development",
    related: ["backend-api-development", "headless-cms-development", "gulf"],
  },
  {
    kind: "service",
    slug: "backend-api-development",
    label: "Backend APIs",
    metaTitle: "NestJS Backend and API Developer | Aqeel Ahmad",
    metaDescription:
      "Backend API development in NestJS and PostgreSQL: authentication, Stripe payments, Redis caching, real-time messaging and documented endpoints for any client.",
    keywords: [
      "NestJS developer",
      "backend developer",
      "API developer",
      "Node.js developer",
      "PostgreSQL developer",
      "mobile app backend developer",
    ],
    eyebrow: "Service · NestJS · PostgreSQL",
    headline: "Backend API development in NestJS and PostgreSQL.",
    intro:
      "I build the APIs behind the mobile apps and web platforms I ship: NestJS and PostgreSQL with authentication, payments, caching, file uploads and real-time messaging. Because I also build the clients, the API is designed for the screens that consume it, with a typed contract so the app and the backend stay in step.",
    proof: [
      { value: "38", label: "Endpoints in one CRM API, across 8 modules" },
      { value: "25", label: "Controllers in one mobile app backend" },
      { value: "20+", label: "Products shipped across mobile and web" },
      { value: "7+", label: "Years shipping production software" },
    ],
    sections: [
      {
        title: "What you get",
        points: [
          "NestJS APIs on PostgreSQL with TypeORM or Prisma, with migrations under version control",
          "Authentication with Passport and JWT, HttpOnly cookies and CSRF protection",
          "Stripe payments, AWS S3 presigned uploads and Socket.IO real-time messaging",
          "Redis caching and rate limiting, helmet and structured logging",
          "Swagger and OpenAPI documentation, with typed API clients generated from the contract",
          "CI and deploy workflows, Docker and error monitoring",
        ],
      },
      {
        title: "Typical engagements",
        points: [
          "A mobile app backend built alongside the React Native or Flutter client",
          "Splitting a Next.js monolith into a NestJS API and a separate frontend",
          "Adding payments, role permissions or real-time features to an existing API",
        ],
      },
    ],
    stack: ["NestJS", "Node.js", "TypeScript", "PostgreSQL", "Prisma", "TypeORM", "Redis", "Stripe", "Socket.IO", "AWS S3", "Docker", "Swagger"],
    projectSlugs: [
      "sales-crm-platform",
      "clinic-group-patient-app",
      "multi-tenant-sales-platform",
      "clinics-admin-crm",
    ],
    faq: [
      {
        question: "Can you build the backend for my mobile app?",
        answer:
          "Yes. For a clinic group patient app I built the mobile backend in NestJS and Prisma with 25 controllers and 22 models, covering JWT authentication, video visit tokens and presigned file uploads, alongside the app itself.",
      },
      {
        question: "How do you keep an API secure?",
        answer:
          "Sessions use JWT in an HttpOnly cookie with CSRF protection, endpoints are rate limited with Redis, inputs are validated, and role permissions come from one catalogue. Logging is structured and errors are monitored.",
      },
      {
        question: "Do you document the API?",
        answer:
          "Yes. Endpoints are documented with Swagger, and typed clients can be generated from the OpenAPI contract so the frontend and the backend cannot drift apart silently.",
      },
      { question: "What does a backend project cost?", answer: PRICING_ANSWER },
    ],
    serviceType: "Backend and API development",
    related: ["react-native-app-development", "nextjs-web-development", "north-america"],
  },
];

export const regionPages: LandingPage[] = [
  {
    kind: "region",
    slug: "gulf",
    label: "UAE, Saudi Arabia and the Gulf",
    metaTitle: "Mobile App Developer for UAE and Saudi Arabia | Aqeel Ahmad",
    metaDescription:
      "Mobile app and web developer for the UAE, Saudi Arabia, Qatar and the Gulf. Arabic RTL apps, a Saudi patient app with 100K+ downloads, close to your time zone.",
    keywords: [
      "mobile app developer UAE",
      "mobile app developer Dubai",
      "mobile app developer Saudi Arabia",
      "app developer Riyadh",
      "web developer Dubai",
      "Arabic app developer",
      "React Native developer Gulf",
    ],
    eyebrow: "Hire · UAE · Saudi Arabia · Qatar · Kuwait · Bahrain · Oman",
    headline: "Mobile app and web developer for the UAE, Saudi Arabia and the Gulf.",
    intro:
      "Much of my shipped work is for Gulf clients: a patient app for a Saudi hospital group with 100K+ downloads, a patient app and web portal for a Saudi clinic group, a field agent CRM for a Gulf real estate brokerage and a bilingual website for a Gulf industrial trading company. I build in English and Arabic with full RTL support, and I work from Lahore, one to two hours ahead of your working day.",
    proof: [
      { value: "100K+", label: "Downloads on a Saudi hospital group patient app" },
      { value: "4.9", label: "Google Play rating from 5,800+ reviews" },
      { value: "1 to 2 hrs", label: "Time difference with the Gulf (Lahore is GMT+5)" },
      { value: "3", label: "Stores: App Store, Google Play, Huawei AppGallery" },
    ],
    sections: [
      {
        title: "Why Gulf teams work with me",
        points: [
          "Arabic and English in every layer: RTL layouts, locale routing, Hijri dates and parallel Arabic content fields in the CMS",
          "Healthcare depth: booking, teleconsultation, video visits, lab results, payments and medication refills for hospital and clinic groups",
          "Huawei AppGallery releases alongside the App Store and Google Play",
          "Working hours that match yours: Lahore is one hour ahead of the UAE and Oman, and two hours ahead of Saudi Arabia, Qatar, Kuwait and Bahrain",
          "Remote contracts by default, and open to onsite roles in the Gulf with relocation support",
        ],
      },
      {
        title: "What I build for Gulf clients",
        points: [
          "Patient, customer and field staff apps in React Native, Expo and Flutter",
          "Bilingual company websites and customer portals in Next.js",
          "Admin dashboards, CRMs and CMS platforms for operations teams",
          "NestJS and PostgreSQL backends with payments and real-time features",
        ],
      },
    ],
    stack: ["React Native", "Expo", "Flutter", "Next.js", "NestJS", "next-intl", "i18next", "Arabic RTL", "Huawei AppGallery"],
    projectSlugs: [
      "hospital-patient-app",
      "clinic-group-patient-app",
      "real-estate-field-agent-crm",
      "gulf-industrial-website",
      "clinics-patient-portal",
      "clinics-admin-crm",
    ],
    faq: [
      {
        question: "Do you build Arabic apps with right-to-left layouts?",
        answer:
          "Yes. My apps and websites for Gulf clients run in English and Arabic with RTL layouts, and a recent patient app also supports Hijri dates. On the web I use locale routing with metadata per language, so the Arabic pages are indexed properly.",
      },
      {
        question: "Can you work in our time zone?",
        answer:
          "Yes. I work from Lahore at GMT+5, which is one hour ahead of the UAE and Oman and two hours ahead of Saudi Arabia, Qatar, Kuwait and Bahrain, so a normal Gulf working day overlaps almost fully with mine.",
      },
      {
        question: "Are you available for onsite roles in the Gulf?",
        answer:
          "Yes. The published rates are for remote engagements. For onsite roles with relocation support, salary is agreed case by case based on the benefits and perks on offer.",
      },
      {
        question: "Can you publish to Huawei AppGallery?",
        answer:
          "Yes. I have shipped and maintained apps on the Apple App Store, Google Play and Huawei AppGallery, and I handle the submission and compliance for each store.",
      },
    ],
    serviceType: "Mobile app and web development for the Gulf region",
    related: ["react-native-app-development", "nextjs-web-development", "admin-dashboard-development"],
  },
  {
    kind: "region",
    slug: "europe",
    label: "UK and Europe",
    metaTitle: "Remote Mobile App and Web Developer for Europe | Aqeel Ahmad",
    metaDescription:
      "Remote senior mobile app and web developer for teams in the UK and Europe. React Native, Flutter and Next.js, WCAG 2.2 AA checks in CI, from $20 per hour.",
    keywords: [
      "remote mobile app developer Europe",
      "React Native developer UK",
      "Flutter developer Germany",
      "freelance app developer Europe",
      "Next.js developer UK",
      "remote web developer Europe",
    ],
    eyebrow: "Hire · United Kingdom · Germany · Netherlands · Europe",
    headline: "Remote mobile app and web developer for teams in the UK and Europe.",
    intro:
      "I work remotely with startups and product teams across Europe as a senior mobile and full-stack engineer: React Native, Expo and Flutter on mobile, Next.js and NestJS on the web. You get senior delivery at a contractor rate, a real overlap with the European working day and an engineer who owns the release, not only the tickets.",
    proof: [
      { value: "20+", label: "Products shipped across mobile and web" },
      { value: "3 to 5 hrs", label: "Ahead of Central European and UK time" },
      { value: "WCAG 2.2 AA", label: "Accessibility checked in CI on every route" },
      { value: "$20", label: "Per hour for remote support, monthly from $1,500" },
    ],
    sections: [
      {
        title: "Why European teams work with me",
        points: [
          "Overlap with your day: Lahore is three to four hours ahead of Central European time and four to five ahead of the UK, so your morning and early afternoon are shared working hours",
          "Accessibility as a build gate: Playwright checks against WCAG 2.2 AA on every route, which includes the level A and AA criteria that European accessibility rules build on",
          "Work under your NDA and inside your repository, your tracker and your chat",
          "Written scope, estimate and milestones before a fixed-scope project starts",
          "Monthly part-time or full-time engagement when you need capacity without a hire",
        ],
      },
      {
        title: "What I build for European clients",
        points: [
          "iOS and Android apps in React Native, Expo and Flutter, shipped to the stores",
          "Next.js frontends with technical SEO, Core Web Vitals and multi-language routing",
          "Headless CMS sites on Sanity and custom admin dashboards",
          "NestJS and PostgreSQL APIs with payments, caching and real-time features",
        ],
      },
    ],
    stack: ["React Native", "Flutter", "Next.js", "React", "TypeScript", "NestJS", "PostgreSQL", "Sanity", "Playwright"],
    projectSlugs: [
      "fintech-gifting-app",
      "sales-crm-platform",
      "gifting-web-storefront",
      "consumer-vpn-app",
      "telemedicine-app",
      "multi-tenant-sales-platform",
    ],
    faq: [
      {
        question: "How much overlap do you have with European working hours?",
        answer:
          "I work from Lahore at GMT+5. That is three to four hours ahead of Central European time and four to five hours ahead of the UK, depending on daylight saving, so your morning and early afternoon fall inside my working day and stand-ups and reviews happen live.",
      },
      {
        question: "How do contracts work with a developer outside Europe?",
        answer:
          "I work as an individual contractor under your contract and NDA. A fixed-scope project has a written scope and milestones agreed before work starts, and ongoing work runs monthly or hourly. The details are settled on the discovery call.",
      },
      {
        question: "Do you test for accessibility?",
        answer:
          "Yes. On recent web platforms I run Playwright accessibility checks against WCAG 2.2 AA on every route in CI, together with unit tests and a JavaScript budget per route, so regressions are caught before release.",
      },
      { question: "What are your rates?", answer: PRICING_ANSWER },
    ],
    serviceType: "Remote mobile app and web development for Europe",
    related: ["flutter-app-development", "nextjs-web-development", "headless-cms-development"],
  },
  {
    kind: "region",
    slug: "north-america",
    label: "USA and Canada",
    metaTitle: "Remote Mobile App and Web Developer for the US | Aqeel Ahmad",
    metaDescription:
      "Remote senior mobile app and web developer for US and Canadian startups. React Native, Flutter, Next.js and AI features, 20+ products shipped, from $20 an hour.",
    keywords: [
      "remote React Native developer USA",
      "hire mobile app developer USA",
      "freelance app developer for startups",
      "offshore mobile app developer",
      "remote Next.js developer",
      "hire Flutter developer USA",
    ],
    eyebrow: "Hire · United States · Canada",
    headline: "Remote mobile app and web developer for US and Canadian startups.",
    intro:
      "I work remotely with North American startups and product teams as a senior mobile and full-stack engineer. Recent work includes a FinTech gifting app live on the App Store and Google Play with Stripe payments and AI written messages, and core modules of a US healthcare platform used to train and test AI agents. You get senior ownership of the build and the release at a fraction of a local hire.",
    proof: [
      { value: "20+", label: "Products shipped across mobile and web" },
      { value: "100K+", label: "Downloads on one patient app" },
      { value: "$3,000", label: "Per month for a full-time remote engagement" },
      { value: "$20", label: "Per hour for remote support, no minimum" },
    ],
    sections: [
      {
        title: "Why North American teams work with me",
        points: [
          "Senior delivery at a remote rate: architecture, code review and releases owned by one engineer",
          "A daily overlap: mornings in US Eastern time fall in the evening in Lahore, and work moves forward overnight while your team is offline",
          "Product stack US startups already run: Stripe, Auth0, PostHog, LaunchDarkly, Customer.io, RevenueCat and Sentry",
          "AI features in production apps with the OpenAI and Gemini APIs, backed by a Claude Certified Architect certification from Anthropic",
          "Work under your NDA and inside your repository, your tracker and your chat",
        ],
      },
      {
        title: "What I build for North American clients",
        points: [
          "Consumer and enterprise apps in React Native, Expo and Flutter, shipped to the App Store and Google Play",
          "SaaS frontends and marketing sites in Next.js with a headless CMS",
          "NestJS and PostgreSQL APIs with payments, subscriptions and real-time features",
          "Rescue work on live products: analytics, subscriptions, crashes and release pipelines",
        ],
      },
    ],
    stack: ["React Native", "Expo", "Flutter", "Next.js", "NestJS", "Stripe", "Auth0", "PostHog", "LaunchDarkly", "RevenueCat", "OpenAI API"],
    projectSlugs: [
      "fintech-gifting-app",
      "ai-training-health-platform",
      "gifting-web-storefront",
      "consumer-vpn-app",
      "nfc-controller",
      "sales-crm-platform",
    ],
    faq: [
      {
        question: "How does the time difference work with US teams?",
        answer:
          "I work from Lahore at GMT+5, nine to ten hours ahead of US Eastern time. Eastern mornings overlap with my evening, which is where calls and reviews sit, and the rest of the work is delivered while your team is offline, so each morning starts with progress to review.",
      },
      {
        question: "Can you join our existing team and tools?",
        answer:
          "Yes. A monthly engagement places me inside your team: your repository, your sprint board and your chat, with sprint leadership, code reviews and mentoring included when you need them.",
      },
      {
        question: "Do you build AI features?",
        answer:
          "Yes. I have shipped generative features inside a production app with the OpenAI and Gemini APIs, including AI written gift messages, and I hold the Claude Certified Architect, Foundations certification from Anthropic.",
      },
      { question: "What are your rates?", answer: PRICING_ANSWER },
    ],
    serviceType: "Remote mobile app and web development for North America",
    related: ["react-native-app-development", "backend-api-development", "nextjs-web-development"],
  },
];

export const landingPages: LandingPage[] = [...servicePages, ...regionPages];

export const findLanding = (kind: LandingPage["kind"], slug: string) =>
  landingPages.find((p) => p.kind === kind && p.slug === slug);
