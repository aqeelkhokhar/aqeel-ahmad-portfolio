import { JsonLd } from "@/components/JsonLd";
import { education } from "@/data/education";
import { faq } from "@/data/faq";
import { landingPath, servicePages } from "@/data/landings";
import { personalInfo } from "@/data/personal";
import { services } from "@/data/services";
import { socialLinks } from "@/data/social";
import { AREA_SERVED, PERSON_ID, SITE_URL, WEBSITE_ID, abs, graph } from "@/lib/seo";

// Site-wide entities, emitted once from the root layout: the Person (the
// anchor for name queries, with the role phrases the site targets) and the
// WebSite. Page-level nodes (WebPage, Service, FAQPage, BreadcrumbList) are
// emitted by each page and point back at these ids.
export function StructuredData() {
  const person = {
    "@type": "Person",
    "@id": PERSON_ID,
    name: personalInfo.name,
    jobTitle: "Senior Mobile App and Full-Stack Web Developer",
    description: personalInfo.metaDescription,
    url: SITE_URL,
    image: `${SITE_URL}${personalInfo.profileImage}`,
    email: `mailto:${personalInfo.email}`,
    telephone: `+${personalInfo.countryCode}${personalInfo.phone}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lahore",
      addressCountry: "PK",
    },
    alumniOf: education.map((e) => ({
      "@type": "EducationalOrganization",
      name: e.institution,
    })),
    sameAs: socialLinks.map((s) => s.href),
    knowsLanguage: ["en"],
    knowsAbout: [
      "Mobile App Development",
      "React Native Development",
      "Flutter Development",
      "Expo",
      "Cross-Platform Mobile Development",
      "Native iOS Development (Swift)",
      "Native Android Development (Kotlin)",
      "Web Development",
      "Full-Stack Development",
      "Next.js",
      "React",
      "TypeScript",
      "Headless CMS Development",
      "Sanity CMS",
      "Admin Dashboard and CRM Development",
      "NestJS",
      "PostgreSQL",
      "Mobile CI/CD",
      "App Store and Google Play Releases",
      "Technical SEO and Core Web Vitals",
    ],
    makesOffer: servicePages.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@id": `${abs(landingPath(s))}#service` },
    })),
  };

  const website = {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: `${personalInfo.name} · Portfolio`,
    alternateName: personalInfo.name,
    description: personalInfo.metaDescription,
    publisher: { "@id": PERSON_ID },
    inLanguage: "en",
  };

  return <JsonLd data={graph(person, website)} />;
}

// Home page only: the ProfilePage, the FAQ and the priced engagements.
export function HomeStructuredData() {
  const profilePage = {
    "@type": "ProfilePage",
    "@id": `${SITE_URL}/#profilepage`,
    url: SITE_URL,
    name: personalInfo.metaTitle,
    description: personalInfo.metaDescription,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": PERSON_ID },
    mainEntity: { "@id": PERSON_ID },
    inLanguage: "en",
  };

  const faqPage = faq.length
    ? {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      }
    : null;

  const offerCatalog = {
    "@type": "Service",
    "@id": `${SITE_URL}/#engagements`,
    name: "Mobile app and web development",
    serviceType: "Software development",
    provider: { "@id": PERSON_ID },
    areaServed: AREA_SERVED,
    url: abs("/#services"),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Engagements",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        name: s.title,
        description: s.pitch,
        ...(s.price?.startsWith("$")
          ? { price: s.price.replace(/[$,]/g, ""), priceCurrency: "USD" }
          : {}),
      })),
    },
  };

  return <JsonLd data={graph(profilePage, faqPage, offerCatalog)} />;
}
