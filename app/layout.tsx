import type { Metadata, Viewport } from "next";
import { Syne, Instrument_Serif, Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { CustomCursor } from "@/components/interactive/CustomCursor";
import { ClickSpark } from "@/components/interactive/ClickSpark";
import { SmoothScroller } from "@/components/layout/SmoothScroller";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#07080B",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://furqanahmadbasra.vercel.app"),
  title: {
    default: "Furqan Ahmad Basra — Applied AI, Distributed Systems & Compilers",
    template: "%s · Furqan Ahmad Basra",
  },
  description:
    "Engineering portfolio of Furqan Ahmad Basra — quantized edge intelligence, low-latency retrieval architectures, CRDT distributed systems, and compiler toolchains.",
  authors: [{ name: "Furqan Ahmad Basra" }],
  openGraph: {
    title: "Furqan Ahmad Basra — Applied AI & Systems Engineering",
    description:
      "Quantized edge intelligence, low-latency retrieval architectures, CRDT distributed systems, and compiler toolchains.",
    url: "https://furqanahmadbasra.vercel.app",
    siteName: "Furqan Ahmad Basra",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${instrumentSerif.variable} ${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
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
