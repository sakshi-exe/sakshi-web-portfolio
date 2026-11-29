import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { MotionConfig } from "framer-motion";
import { siteConfig, getSiteUrl } from "@/src/lib/site";
import "./globals.css";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  url: getSiteUrl(),
  jobTitle: "AI & ML Student | Full Stack Developer | Community Leader",
  description: siteConfig.description,
  sameAs: [
    "https://github.com/sakshi-exe",
    "https://www.linkedin.com/in/sakshi-rakhade-9081a332a/",
    "https://www.instagram.com/ll.sakshiii.ll/",
  ],
  knowsAbout: [
    "Artificial Intelligence",
    "Machine Learning",
    "Full Stack Development",
    "Research",
    "Community Leadership",
    "Hackathons",
    "Open Source",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: siteConfig.title,
    template: "%s | Sakshi Rakhade",
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: {
    canonical: getSiteUrl(),
  },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: getSiteUrl(),
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${getSiteUrl()}/images/profile/Sakshi.png`,
        width: 941,
        height: 1672,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [`${getSiteUrl()}/images/profile/Sakshi.png`],
    creator: "@sakshii_",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#C2183A",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Script
          id="theme-bootstrap"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `(() => {
              const root = document.documentElement;
              let savedTheme = null;
              try {
                savedTheme = window.localStorage.getItem("sakshi-theme");
              } catch (error) {
                console.error("Unable to read the saved theme preference.", error);
              }
              const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
              const theme = savedTheme === "light" || savedTheme === "dark"
                ? savedTheme
                : prefersLight ? "light" : "dark";
              root.dataset.theme = theme;
              root.classList.toggle("light", theme === "light");
              root.classList.toggle("dark", theme === "dark");
            })();`,
          }}
        />
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
        <Script id="person-schema" type="application/ld+json" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      </body>
    </html>
  );
}
