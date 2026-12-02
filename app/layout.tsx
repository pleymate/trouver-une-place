import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/components/language-provider";

// Fonts are loaded via CSS @import in globals.css to avoid Turbopack issues with @cloudflare/next-on-pages

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://trouveruneplace.com';
const DEFAULT_TITLE = "Trouver une place de parking à Paris : carte gratuite";
const DEFAULT_DESCRIPTION = "Carte interactive et gratuite de toutes les places de stationnement à Paris : gratuit, payant, électrique, handicap, livraison et deux-roues. Recherche par adresse.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: "%s | Trouver une place"
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: "Trouver une place",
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
    url: "/",
    siteName: "Trouver une place",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Trouver une place - Carte des places de parking à Paris",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: ["/og-image.png"],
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
  icons: {
    // favicon.ico is added automatically from app/favicon.ico.
    // apple-icon.png lives in public/: an app/ icon route would not build on Cloudflare Pages.
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  category: "travel",
  other: {
    "geo.region": "FR-75",
    "geo.placename": "Paris",
    "geo.position": "48.8566;2.3522",
    "ICBM": "48.8566, 2.3522",
    "msvalidate.01": "B98AD7E1D07F33A1EC99D90562FED95E",
  },
};

/**
 * Site-wide structured data (schema.org), linked together with @id so search
 * engines understand the site, its publisher and the free web app it offers.
 */
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      "url": `${SITE_URL}/`,
      "name": "Trouver une place",
      "alternateName": "TrouverUnePlace.com",
      "description": DEFAULT_DESCRIPTION,
      "inLanguage": "fr-FR",
      "publisher": { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      "name": "Trouver une place",
      "url": `${SITE_URL}/`,
      "logo": `${SITE_URL}/logo.svg`,
    },
    {
      "@type": "WebApplication",
      "@id": `${SITE_URL}/#app`,
      "name": "Trouver une place",
      "url": `${SITE_URL}/`,
      "description": DEFAULT_DESCRIPTION,
      "applicationCategory": "TravelApplication",
      "operatingSystem": "Web",
      "inLanguage": ["fr", "en", "zh", "ru", "es", "pt"],
      "isAccessibleForFree": true,
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "EUR",
      },
      "featureList": [
        "Carte interactive des places de stationnement à Paris",
        "Recherche par adresse",
        "Filtres : gratuit, payant, électrique, handicap, livraison, deux-roues",
        "Parkings souterrains avec nombre de places et adresse d'entrée",
      ],
      "screenshot": `${SITE_URL}/og-image.png`,
      "browserRequirements": "Nécessite JavaScript.",
      "areaServed": {
        "@type": "City",
        "name": "Paris",
        "sameAs": "https://fr.wikipedia.org/wiki/Paris",
      },
      "publisher": { "@id": `${SITE_URL}/#organization` },
      "isBasedOn": {
        "@type": "Dataset",
        "name": "Stationnement sur voie publique - emplacements",
        // description and license are required/recommended by Google for Dataset rich results
        "description": "Emplacements de stationnement sur la voie publique à Paris (places payantes, gratuites, livraisons, personnes handicapées, deux-roues, véhicules électriques), publiés par la Ville de Paris sur son portail Open Data.",
        "url": "https://opendata.paris.fr/explore/dataset/stationnement-voie-publique-emplacements/",
        "license": "https://opendatacommons.org/licenses/odbl/1-0/",
        "isAccessibleForFree": true,
        "creator": { "@type": "Organization", "name": "Ville de Paris", "url": "https://www.paris.fr" },
      },
    },
  ],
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
      <head>
        {/* Fonts are loaded from Google Fonts in globals.css: open the connections early */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body
        className="antialiased"
        style={{
          fontFamily: 'var(--font-geist-sans), system-ui, sans-serif',
        }}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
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
