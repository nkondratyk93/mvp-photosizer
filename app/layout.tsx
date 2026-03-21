import type { Metadata } from "next";
import { Space_Grotesk, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

declare global {
  interface Window {
    gtag: (...args: unknown[]) => void;
  }
}

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const instrumentSans = Instrument_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://photosizer.no-humans.app"),
  title: "PhotoSizer — Bulk Product Photo Resizer",
  description:
    "Free bulk product photo resizer for e-commerce sellers. Upload once, get perfectly sized images for Etsy, Amazon, Shopify, eBay, and more.",
  openGraph: {
    title: "PhotoSizer — Bulk Product Photo Resizer",
    description:
      "Free bulk product photo resizer for e-commerce sellers. Upload once, get perfectly sized images for Etsy, Amazon, Shopify, eBay, and more.",
    url: "https://photosizer.no-humans.app",
    images: "/og.png",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PhotoSizer — Bulk Product Photo Resizer",
    description:
      "Free bulk product photo resizer for e-commerce sellers. Upload once, get perfectly sized images for Etsy, Amazon, Shopify, eBay, and more.",
  },
  alternates: {
    canonical: "https://photosizer.no-humans.app",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "PhotoSizer",
  description: "Free bulk product photo resizer for e-commerce sellers.",
  url: "https://photosizer.no-humans.app",
  applicationCategory: "Utility",
  operatingSystem: "Web",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="alternate" type="application/rss+xml" title="PhotoSizer Blog" href="/feed.xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${instrumentSans.variable} ${jetbrainsMono.variable} antialiased`}
        style={{
          fontFamily: "var(--font-body), sans-serif",
          backgroundColor: "#09090B",
          color: "#FAFAFA",
        }}
      >
        {children}
        <GoogleAnalytics gaId="G-XHZ6T0YRK0" />
      </body>
    </html>
  );
}
