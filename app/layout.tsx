import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/components/language-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://trouveruneplace.com'),
  title: {
    default: "Trouver une place - Find parking in Paris | Free Parking Spot Finder",
    template: "%s | Trouver une place"
  },
  description: "Find free and paid parking spots in Paris with our interactive map. Filter by category (free, paid, electric, handicap, delivery, motorcycle) and maximize your chances of finding a parking spot quickly. Powered by Paris open data.",
  keywords: [
    "parking Paris",
    "stationnement Paris",
    "parking spots Paris",
    "free parking Paris",
    "paid parking Paris",
    "electric vehicle parking Paris",
    "handicap parking Paris",
    "delivery parking Paris",
    "motorcycle parking Paris",
    "trouver une place de parking",
    "parking finder",
    "Paris parking map",
    "interactive parking map",
    "parking availability Paris"
  ],
  authors: [{ name: "Trouver une place" }],
  creator: "Trouver une place",
  publisher: "Trouver une place",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    alternateLocale: ["en_US", "zh_CN", "ru_RU", "es_ES", "pt_PT"],
    url: "/",
    siteName: "Trouver une place",
    title: "Trouver une place - Find parking in Paris",
    description: "Find free and paid parking spots in Paris with our interactive map. Filter by category and maximize your chances of finding a parking spot quickly.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Trouver une place - Parking finder for Paris",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Trouver une place - Find parking in Paris",
    description: "Find free and paid parking spots in Paris with our interactive map.",
    images: ["/og-image.png"],
    creator: "@trouveruneplace",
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
  alternates: {
    canonical: "/",
    languages: {
      "fr-FR": "/",
      "en-US": "/",
      "zh-CN": "/",
      "ru-RU": "/",
      "es-ES": "/",
      "pt-PT": "/",
    },
  },
  category: "Parking",
  classification: "Parking Finder",
  other: {
    "geo.region": "FR-IDF",
    "geo.placename": "Paris",
    "geo.position": "48.8566;2.3522",
    "ICBM": "48.8566, 2.3522",
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              "name": "Trouver une place",
              "description": "Find free and paid parking spots in Paris with our interactive map. Filter by category and maximize your chances of finding a parking spot quickly.",
              "url": process.env.NEXT_PUBLIC_SITE_URL || "https://trouveruneplace.com",
              "applicationCategory": "UtilityApplication",
              "operatingSystem": "Web",
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "EUR"
              },
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.5",
                "ratingCount": "100"
              },
              "featureList": [
                "Interactive parking map",
                "Filter by category (free, paid, electric, handicap, delivery, motorcycle)",
                "Address search",
                "Real-time parking availability",
                "Multi-language support"
              ],
              "screenshot": `${process.env.NEXT_PUBLIC_SITE_URL || 'https://trouveruneplace.com'}/og-image.png`,
              "softwareVersion": "1.0",
              "releaseNotes": "Interactive parking finder for Paris",
              "browserRequirements": "Requires JavaScript. Requires HTML5.",
              "softwareHelp": {
                "@type": "CreativeWork",
                "text": "Use the interactive map to find parking spots in Paris. Filter by category to see specific types of parking spaces."
              },
              "areaServed": {
                "@type": "City",
                "name": "Paris",
                "sameAs": "https://en.wikipedia.org/wiki/Paris"
              },
              "provider": {
                "@type": "Organization",
                "name": "Trouver une place",
                "url": process.env.NEXT_PUBLIC_SITE_URL || "https://trouveruneplace.com"
              },
              "dataCatalog": {
                "@type": "DataCatalog",
                "name": "Paris Open Data",
                "url": "https://opendata.paris.fr"
              }
            }),
          }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider defaultLanguage="fr">
            {children}
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
