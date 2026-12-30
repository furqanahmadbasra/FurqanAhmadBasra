import type { Metadata, Viewport } from "next";
import { Syne, Instrument_Serif, Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { CustomCursor } from "@/components/interactive/CustomCursor";
import { ClickSpark } from "@/components/interactive/ClickSpark";
import { SmoothScroller } from "@/components/layout/SmoothScroller";
import {
  CORE_KEYWORDS,
  SITE_URL,
  getGlobalEntityGraph,
  serializeJsonLd,
} from "@/data/seo";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-instrument-serif",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#07080B",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Furqan Ahmad Basra (Furqan Basra) — AI Developer, Applied ML & Systems Engineer",
    template: "%s · Furqan Ahmad Basra",
  },
  description:
    "Furqan Ahmad Basra (Furqan Basra) is an AI Developer, Applied Machine Learning Engineer, and Systems Software Engineer building quantized edge AI, RAG retrieval engines, distributed CRDT full-stack web apps, and compiler toolchains.",
  applicationName: "Furqan Ahmad Basra Portfolio",
  authors: [{ name: "Furqan Ahmad Basra", url: SITE_URL }],
  creator: "Furqan Ahmad Basra",
  publisher: "Furqan Ahmad Basra",
  category: "technology",
  keywords: CORE_KEYWORDS,
  alternates: {
    canonical: "/",
    types: {
      "text/plain": "/llms.txt",
    },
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
  openGraph: {
    title:
      "Furqan Ahmad Basra — AI Developer, Applied ML & Systems Software Engineer",
    description:
      "Official portfolio of Furqan Ahmad Basra (Furqan Basra): quantized edge intelligence, neural RAG search, distributed CRDT web systems, and compiler engineering.",
    url: SITE_URL,
    siteName: "Furqan Ahmad Basra",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Furqan Ahmad Basra — AI Developer & Systems Software Engineer",
    description:
      "AI Developer & Systems Engineer building quantized edge AI, RAG retrieval engines, CRDT web platforms, and C/C++ compiler systems.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const entityGraph = getGlobalEntityGraph();

  return (
    <html
      lang="en"
      className={`${syne.variable} ${instrumentSerif.variable} ${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(entityGraph),
          }}
        />
        <a href="#main-canvas" className="skip-link">
          Skip to content
        </a>
        <SmoothScroller />
        <CustomCursor />
        <ClickSpark />
        <div id="main-canvas">{children}</div>
      </body>
    </html>
  );
}
