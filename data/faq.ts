import type { FaqItem } from "./types";

// Answers double as SEO content: each one naturally carries the role
// keywords the site targets (mobile developer, React Native developer,
// Flutter developer, native iOS and Android, web and full stack developer).
// The FAQ section auto-hides when this array is empty, and the same data
// feeds the FAQPage JSON-LD in StructuredData.
export const faq: FaqItem[] = [
  // Buyer questions first: these are what founders ask before booking.
  {
    question: "How is a project scoped and priced?",
    answer:
      "Every engagement starts with a free 20 minute discovery call. For a fixed scope project you then get a written scope, an estimate and milestones before any work starts, so the price is agreed up front. Ongoing work runs monthly, and small jobs on a live product run hourly with no minimum.",
  },
  {
    question: "What happens after launch?",
    answer:
      "A fixed scope project includes a 2 week post launch warranty. After that I stay available for hourly support, which covers bug fixes, dependency upgrades, store submissions and release pipelines. I also leave crash reporting, alerting and runbooks in place so your team can run the product alone.",
  },
  {
    question: "Can you work under an NDA?",
    answer:
      "Yes. Much of the work on this page was delivered under NDA, which is why client names are withheld and the products are described by what they do. I am happy to walk through the relevant work in more detail on a call.",
  },
  {
    question: "What kind of mobile developer are you?",
    answer:
      "I am a senior cross platform mobile engineer. I build iOS and Android apps with React Native and Flutter, and I write native modules in Swift and Kotlin when a feature needs platform depth. In 7+ years as a mobile developer I have shipped 20+ products across mobile and web, with apps live on the App Store, Google Play and Huawei AppGallery.",
  },
  {
    question: "Should my product use React Native or Flutter?",
    answer:
      "Either can be the right call, and I work at a senior level in both. As a React Native developer and a Flutter developer I recommend based on your roadmap, your team skills and your performance needs, not my preference. On a discovery call you will get a clear, honest read within 20 minutes.",
  },
  {
    question: "Do you handle native iOS and native Android work?",
    answer:
      "Yes. I develop native modules in Swift as a native iOS developer and in Kotlin as a native Android developer, integrate platform APIs such as NFC, HealthKit and Google Fit, and own code signing, store compliance and releases on both platforms end to end.",
  },
  {
    question: "Do you also work as a web or full stack developer?",
    answer:
      "Yes. Alongside mobile I work as a full stack developer on production web platforms: Next.js and React on the frontend, NestJS and PostgreSQL on the backend, with payments, real time features, bilingual English and Arabic support and technical SEO included.",
  },
  {
    question: "How do engagements usually start?",
    answer:
      "With a free 20 minute discovery call. From there most clients pick one of four shapes: a fixed scope project of 2 to 12 weeks, a part-time or full-time monthly engagement, or hourly support for a product that is already live.",
  },
  {
    question: "Do you work with remote and international clients?",
    answer:
      "Yes. I work remotely from Lahore, Pakistan (GMT+5) with startups and product teams across the Gulf region, Europe and North America, and I keep a generous overlap with your working hours. Communication runs through whatever your team already uses.",
  },
];
