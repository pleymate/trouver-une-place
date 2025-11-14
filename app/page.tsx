import { Header } from "@/components/header";
import { MapContainerComponent } from "@/components/map-container";
import type { Metadata } from "next";

/**
 * Page metadata for SEO and social sharing
 */
export const metadata: Metadata = {
  title: "Trouver une place de parking à Paris - Guide et carte de stationnement",
  description: "Guide complet pour trouver une place de parking à Paris. Carte interactive de stationnement avec recherche par adresse. Cherchez des places de parking gratuites, payantes, électriques, handicap, livraison et deux-roues. Trouvez rapidement un stationnement près de vous.",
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
  openGraph: {
    title: "Trouver une place de parking à Paris - Guide et carte de stationnement",
    description: "Guide complet pour trouver une place de parking à Paris. Carte interactive de stationnement avec recherche par adresse. Cherchez des places de parking gratuites, payantes, électriques, handicap, livraison et deux-roues.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Trouver une place de parking à Paris - Guide et carte de stationnement",
    description: "Guide complet pour trouver une place de parking à Paris. Carte interactive de stationnement avec recherche par adresse.",
  },
};

/**
 * Home page component - main entry point of the application.
 * Displays the header and interactive parking map.
 */
export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1 pt-16 md:pt-20" role="main" aria-label="Guide et carte pour trouver une place de parking à Paris">
        <MapContainerComponent />
      </main>
    </div>
  );
}
