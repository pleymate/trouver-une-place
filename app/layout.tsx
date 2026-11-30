import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/components/language-provider";

// Fonts are loaded via CSS @import in globals.css to avoid Turbopack issues with @cloudflare/next-on-pages

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://trouveruneplace.com'),
  title: {
    default: "Trouver une place de parking à Paris - Guide et carte de stationnement | Chercher un parking gratuit",
    template: "%s | Trouver une place"
  },
  description: "Carte interactive pour trouver une place de parking à Paris. Guide du stationnement gratuit, payant, électrique, handicap et livraison. Recherche par adresse.",
  keywords: [
    "trouver une place de parking",
    "place de parking Paris",
    "stationnement Paris",
    "carte parking Paris",
    "guide parking Paris",
    "chercher parking Paris",
    "recherche stationnement Paris",
    "parking gratuit Paris",
    "parking payant Paris",
    "stationnement gratuit Paris",
    "stationnement payant Paris",
    "carte stationnement Paris",
    "trouver stationnement",
    "chercher une place",
    "place de stationnement",
    "parking électrique Paris",
    "stationnement véhicule électrique Paris",
    "parking handicap Paris",
    "parking livraison Paris",
    "stationnement deux-roues Paris",
    "carte interactive parking",
    "recherche parking",
    "disponibilité parking Paris",
    "où se garer Paris",
    "trouver un parking"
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
    title: "Trouver une place de parking à Paris - Guide et carte de stationnement",
    description: "Carte interactive pour trouver une place de parking à Paris. Guide du stationnement gratuit, payant, électrique, handicap et livraison. Recherche par adresse.",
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
  icons: {
    // favicon.ico is added automatically from app/favicon.ico.
    // apple-icon.png lives in public/: an app/ icon route would not build on Cloudflare Pages.
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  category: "Parking",
  classification: "Parking Finder",
  other: {
    "geo.region": "FR-IDF",
    "geo.placename": "Paris",
    "geo.position": "48.8566;2.3522",
    "ICBM": "48.8566, 2.3522",
    "msvalidate.01": "B98AD7E1D07F33A1EC99D90562FED95E",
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
        className="antialiased"
        style={{
          fontFamily: 'var(--font-geist-sans), system-ui, sans-serif',
        }}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              "name": "Trouver une place",
              "description": "Guide complet pour trouver une place de parking à Paris. Carte interactive de stationnement avec recherche par adresse. Cherchez des places de parking gratuites, payantes, électriques, handicap, livraison et deux-roues. Trouvez rapidement un stationnement près de vous grâce à notre carte de parking Paris.",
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
                "Carte interactive de stationnement à Paris",
                "Guide complet pour trouver une place de parking",
                "Recherche et carte de parking par adresse",
                "Filtrage par catégorie (gratuit, payant, électrique, handicap, livraison, deux-roues)",
                "Chercher des places de parking disponibles",
                "Support multilingue"
              ],
              "screenshot": `${process.env.NEXT_PUBLIC_SITE_URL || 'https://trouveruneplace.com'}/og-image.png`,
              "softwareVersion": "1.0",
              "releaseNotes": "Recherche interactive de parking pour Paris",
              "browserRequirements": "Nécessite JavaScript. Nécessite HTML5.",
              "softwareHelp": {
                "@type": "CreativeWork",
                "text": "Guide pour trouver une place de parking à Paris : utilisez la carte interactive de stationnement, cherchez par adresse, et filtrez par catégorie (gratuit, payant, électrique, handicap, livraison, deux-roues) pour trouver rapidement un parking près de vous."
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
