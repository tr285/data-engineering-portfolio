import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AIChatbot } from "@/components/chat/AIChatbot";
import { Analytics } from "@/components/layout/Analytics";

const homeTitle = `${siteConfig.name} | Software Developer & Data Engineering Portfolio`;
const homeDescription =
  "Explore Tukaram Gore's professional portfolio featuring Python, SQL, Data Engineering, PySpark, Databricks, software development projects, and technical expertise.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: homeTitle,
    template: `%s · ${siteConfig.name}`,
  },
  description: homeDescription,
  keywords: [...siteConfig.keywords],
  authors: [{ name: siteConfig.name, url: siteConfig.social.github }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: `${siteConfig.name} — Portfolio`,
    title: homeTitle,
    description: homeDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#080B12" },
    { media: "(prefers-color-scheme: light)", color: "#F6F8FB" },
  ],
  width: "device-width",
  initialScale: 1,
};

/** Sets the theme before first paint to avoid a flash. Dark is the default. */
const themeScript = `(function(){try{var t=localStorage.getItem('theme');document.documentElement.setAttribute('data-theme',t==='light'?'light':'dark');}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  alternateName: siteConfig.resumeName,
  jobTitle: "Software Developer & Aspiring Data Engineer",
  description: homeDescription,
  url: siteConfig.url,
  email: `mailto:${siteConfig.contact.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Latur", addressRegion: "Maharashtra", addressCountry: "IN" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Ajeenkya DY Patil University" },
  sameAs: [siteConfig.social.github, siteConfig.social.linkedin, siteConfig.social.leetcode],
  knowsAbout: [
    "Data Engineering",
    "Software Development",
    "Python",
    "SQL",
    "PySpark",
    "Databricks",
    "Apache Kafka",
    "Delta Lake",
    "ETL Pipelines",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: `${siteConfig.name} — Portfolio`,
  url: siteConfig.url,
  author: { "@type": "Person", name: siteConfig.name },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className={`${GeistSans.variable} ${GeistMono.variable} min-h-dvh antialiased`}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-black"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="relative">
          {children}
        </main>
        <Footer />
        <AIChatbot />
        <Analytics />
      </body>
    </html>
  );
}
