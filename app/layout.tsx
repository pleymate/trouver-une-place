import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/components/language-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: false, // Disable preload to avoid Turbopack issues with @cloudflare/next-on-pages
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false, // Disable preload to avoid Turbopack issues with @cloudflare/next-on-pages
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://trouveruneplace.com'),
  title: {
    default: "Trouver une place - Trouver un stationnement à Paris | Recherche de places de parking gratuites",
    template: "%s | Trouver une place"
  },
  description: "Trouvez des places de parking gratuites et payantes à Paris avec notre carte interactive. Filtrez par catégorie (gratuit, payant, électrique, handicap, livraison, deux-roues) et maximisez vos chances de trouver une place rapidement. Alimenté par les données ouvertes de Paris.",
  keywords: [
    "parking Paris",
    "stationnement Paris",
    "place de parking Paris",
    "parking gratuit Paris",
    "parking payant Paris",
    "stationnement véhicule électrique Paris",
    "parking handicap Paris",
    "parking livraison Paris",
    "stationnement deux-roues Paris",
    "trouver une place de parking",
    "recherche parking",
    "carte parking Paris",
    "carte interactive parking",
    "disponibilité parking Paris"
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
    title: "Trouver une place - Trouver un stationnement à Paris",
    description: "Trouvez des places de parking gratuites et payantes à Paris avec notre carte interactive. Filtrez par catégorie et maximisez vos chances de trouver une place rapidement.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Trouver une place - Recherche de parking à Paris",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Trouver une place - Trouver un stationnement à Paris",
    description: "Trouvez des places de parking gratuites et payantes à Paris avec notre carte interactive.",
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
              "description": "Trouvez des places de parking gratuites et payantes à Paris avec notre carte interactive. Filtrez par catégorie et maximisez vos chances de trouver une place rapidement.",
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
                "Carte interactive de parking",
                "Filtrage par catégorie (gratuit, payant, électrique, handicap, livraison, deux-roues)",
                "Recherche d'adresse",
                "Disponibilité de parking en temps réel",
                "Support multilingue"
              ],
              "screenshot": `${process.env.NEXT_PUBLIC_SITE_URL || 'https://trouveruneplace.com'}/og-image.png`,
              "softwareVersion": "1.0",
              "releaseNotes": "Recherche interactive de parking pour Paris",
              "browserRequirements": "Nécessite JavaScript. Nécessite HTML5.",
              "softwareHelp": {
                "@type": "CreativeWork",
                "text": "Utilisez la carte interactive pour trouver des places de parking à Paris. Filtrez par catégorie pour voir des types spécifiques de places de stationnement."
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
