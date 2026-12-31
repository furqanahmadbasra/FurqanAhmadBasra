import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SmoothScroller } from "@/components/layout/SmoothScroller";
import { CommandMenu } from "@/components/layout/CommandMenu";
import {
  CORE_KEYWORDS,
  SITE_URL,
  getGlobalEntityGraph,
  serializeJsonLd,
} from "@/data/seo";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0B0B0A" },
    { media: "(prefers-color-scheme: light)", color: "#F7F7F4" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Furqan Ahmad Basra (Furqan Basra) - AI Developer, Systems & Applied ML Engineer",
    template: "%s | Furqan Ahmad Basra",
  },
  description:
    "Furqan Ahmad Basra (Furqan Basra) is an AI Developer, Applied Machine Learning Engineer, and Systems Software Engineer at NUST Islamabad building offline Edge AI and SLMs, neural RAG engines, distributed CRDT web platforms, and C/C++ compiler toolchains.",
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
      "Furqan Ahmad Basra - AI Developer, Systems & Applied ML Engineer",
    description:
      "Engineering portfolio of Furqan Ahmad Basra: offline Edge AI and SLMs, neural RAG search, distributed CRDT web systems, and C/C++ compiler toolchains.",
    url: SITE_URL,
    siteName: "Furqan Ahmad Basra",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Furqan Ahmad Basra - AI Developer & Systems Software Engineer",
    description:
      "AI Developer and Systems Engineer building offline Edge AI and SLMs, RAG retrieval engines, CRDT web platforms, and C/C++ compiler systems.",
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('fab-theme');
    var theme = saved === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const entityGraph = getGlobalEntityGraph();

  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(entityGraph),
          }}
        />
        <a href="#main-canvas" className="skip-link">
          Skip to main content
        </a>
        <SmoothScroller />
        <CommandMenu />
        <div id="main-canvas">{children}</div>
      </body>
    </html>
  );
}
