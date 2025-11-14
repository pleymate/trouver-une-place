import { Header } from "@/components/header";
import { MapContainerComponent } from "@/components/map-container";
import type { Metadata } from "next";

/**
 * Page metadata for SEO and social sharing
 */
export const metadata: Metadata = {
  title: "Trouver un stationnement à Paris - Carte interactive de parking",
  description: "Utilisez notre carte interactive pour trouver des places de parking gratuites et payantes à Paris. Filtrez par catégorie (gratuit, payant, électrique, handicap, livraison, deux-roues) et maximisez vos chances de trouver une place rapidement.",
  keywords: [
    "parking Paris",
    "place de parking Paris",
    "stationnement Paris",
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
  openGraph: {
    title: "Trouver un stationnement à Paris - Carte interactive de parking",
    description: "Utilisez notre carte interactive pour trouver des places de parking gratuites et payantes à Paris. Filtrez par catégorie et maximisez vos chances de trouver une place rapidement.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Trouver un stationnement à Paris - Carte interactive de parking",
    description: "Utilisez notre carte interactive pour trouver des places de parking gratuites et payantes à Paris.",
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
      <main className="flex-1 pt-16 md:pt-20" role="main" aria-label="Carte de recherche de parking">
        <MapContainerComponent />
      </main>
    </div>
  );
}
