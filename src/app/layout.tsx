import type { Metadata, Viewport } from "next";
import { Fraunces, Hanken_Grotesk } from "next/font/google";

import logoTile from "@/assets/brand/logo-tile.png";
import { site } from "@/config/site";
import { photos } from "@/content/photos";
import { services } from "@/content/services";

import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display-face",
  axes: ["opsz", "SOFT"],
  display: "swap",
});

const body = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const title = `${site.name} | Landscaping & Garden Transformations in Derby`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "landscaping Derby",
    "landscaper Derby",
    "garden transformations Derby",
    "hard landscaping Derbyshire",
    "soft landscaping",
    "garden brickwork",
    "garden renovation design",
    "WD Landscapes",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "/",
    siteName: site.name,
    title,
    description: site.description,
    images: [
      {
        url: photos.heroGardenDeck.src.src,
        width: photos.heroGardenDeck.src.width,
        height: photos.heroGardenDeck.src.height,
        alt: photos.heroGardenDeck.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
    images: [photos.heroGardenDeck.src.src],
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true, email: true },
};

export const viewport: Viewport = {
  themeColor: "#222222",
  colorScheme: "light",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: site.name,
  description: site.description,
  url: site.url,
  telephone: site.phone.international,
  email: site.email,
  logo: new URL(logoTile.src, site.url).toString(),
  image: new URL(photos.heroGardenDeck.src.src, site.url).toString(),
  address: {
    "@type": "PostalAddress",
    addressLocality: site.location,
    addressRegion: site.region,
    addressCountry: "GB",
  },
  areaServed: { "@type": "City", name: site.location },
  sameAs: [site.facebook, site.company.companiesHouse],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Landscaping services",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, description: s.summary },
    })),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${display.variable} ${body.variable}`}>
      <head>
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-dvh">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
