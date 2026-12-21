import type { Metadata } from "next";
import {
  Caveat,
  Instrument_Serif,
  Inter,
  JetBrains_Mono,
} from "next/font/google";
import Script from "next/script";
import { MotionProvider } from "@/components/motion-provider";
import { PLAUSIBLE_DOMAIN, PROFILE, SITE_URL } from "@/data/profile";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-caveat",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PROFILE.name} — ML Engineer`,
    template: `%s | ${PROFILE.name}`,
  },
  description: PROFILE.seoDescription,
  keywords: [
    "Vansh Sharma",
    "IIT Roorkee",
    "ML Engineer",
    "LLM Evaluation",
    "QLoRA",
    "vLLM",
    "RAG",
    "Multi-Agent Systems",
    "Recommender Systems",
    "PyTorch",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.githubUrl }],
  creator: PROFILE.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: `${PROFILE.name} — Portfolio`,
    title: `${PROFILE.name} — ML Engineer`,
    description: PROFILE.seoDescription,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: `${PROFILE.name} — ML engineer building evaluated, production-minded AI systems`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ML Engineer`,
    description: PROFILE.seoDescription,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  jobTitle: "ML Engineer",
  email: `mailto:${PROFILE.email}`,
  telephone: PROFILE.phone,
  url: SITE_URL,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jaipur",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Indian Institute of Technology Roorkee",
  },
  sameAs: [PROFILE.githubUrl, PROFILE.leetcodeUrl, PROFILE.linkedinUrl],
  knowsAbout: [
    "LLM Evaluation",
    "Model Distillation",
    "QLoRA",
    "vLLM",
    "Retrieval-Augmented Generation",
    "Multi-Agent Systems",
    "Recommendation Systems",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${caveat.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[var(--bg)] text-[var(--text-body)] antialiased selection:bg-[var(--text)] selection:text-[var(--bg)]">
        <div className="film-grain" aria-hidden="true" />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:border focus:border-[var(--border-strong)] focus:bg-[var(--bg)] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-[var(--text)]"
        >
          Skip to content
        </a>
        {PLAUSIBLE_DOMAIN ? (
          <Script
            defer
            data-domain={PLAUSIBLE_DOMAIN}
            src="https://plausible.io/js/script.js"
            strategy="afterInteractive"
          />
        ) : null}
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
