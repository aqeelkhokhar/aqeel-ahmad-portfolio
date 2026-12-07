import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Bricolage_Grotesque, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { BookingProvider } from "@/components/BookingProvider";
import { MotionProvider } from "@/components/MotionProvider";
import { StructuredData } from "@/components/StructuredData";
import { AnalyticsBridge } from "@/components/AnalyticsBridge";
import { personalInfo } from "@/data/personal";
import "./globals.css";

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: personalInfo.metaTitle, template: `%s | ${personalInfo.name}` },
  description: personalInfo.metaDescription,
  metadataBase: new URL(personalInfo.siteUrl),
  alternates: { canonical: "/" },
  applicationName: `${personalInfo.name} · Portfolio`,
  creator: personalInfo.name,
  category: "technology",
  keywords: [
    "Aqeel Ahmad",
    "Mobile App Developer",
    "Hire Mobile App Developer",
    "Senior Mobile Engineer",
    "React Native Developer",
    "Flutter Developer",
    "iOS and Android App Developer",
    "Web Developer",
    "Full Stack Developer",
    "Next.js Developer",
    "Headless CMS Developer",
    "Admin Dashboard Developer",
    "NestJS Developer",
    "Freelance Mobile Developer",
    "Remote Mobile Developer",
    "Mobile App Developer UAE",
    "Mobile App Developer Saudi Arabia",
    "Remote App Developer Europe",
    "Remote App Developer USA",
  ],
  authors: [{ name: personalInfo.name, url: personalInfo.siteUrl }],
  publisher: personalInfo.name,
  formatDetection: { telephone: false },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  // Set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION in Vercel to verify Search
  // Console without editing code.
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  openGraph: {
    title: personalInfo.metaTitle,
    description: personalInfo.metaDescription,
    type: "profile",
    url: "/",
    siteName: `${personalInfo.name} · Portfolio`,
    locale: "en_US",
    images: [
      {
        url: "/og/og.png",
        width: 1200,
        height: 630,
        alt: `${personalInfo.name}, senior mobile app and web developer`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: personalInfo.metaTitle,
    description: personalInfo.metaDescription,
    images: ["/og/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#f8f8f5",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${hanken.variable} ${bricolage.variable} ${jetbrains.variable}`}
    >
      <body className="font-sans">
        {/* Gates data-reveal hiding on JS being available; runs before paint
            so scroll-reveal content never flashes and no-JS stays readable. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.setAttribute("data-js","")`,
          }}
        />
        <StructuredData />
        {/* Vercel Web Analytics: no dependency. Turn it on once in the Vercel project
            (Analytics tab); it shows visitors, referrers and UTM tags per channel. */}
        <Script id="va-init" strategy="afterInteractive">
          {`window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };`}
        </Script>
        <Script src="/_vercel/insights/script.js" strategy="afterInteractive" defer />
        <AnalyticsBridge />
        <ThemeProvider attribute="class" defaultTheme="light" forcedTheme="light" disableTransitionOnChange>
          <MotionProvider>
            <BookingProvider>{children}</BookingProvider>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
