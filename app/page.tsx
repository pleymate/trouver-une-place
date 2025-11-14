import { Header } from "@/components/header";
import { MapContainerComponent } from "@/components/map-container";
import type { Metadata } from "next";

/**
 * Page metadata for SEO and social sharing
 */
export const metadata: Metadata = {
  title: "Find Parking in Paris - Interactive Parking Map",
  description: "Use our interactive map to find free and paid parking spots in Paris. Filter by category (free, paid, electric, handicap, delivery, motorcycle) and maximize your chances of finding a parking spot quickly.",
  keywords: [
    "parking Paris",
    "place de parking Paris",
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
  openGraph: {
    title: "Find Parking in Paris - Interactive Parking Map",
    description: "Use our interactive map to find free and paid parking spots in Paris. Filter by category and maximize your chances of finding a parking spot quickly.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Find Parking in Paris - Interactive Parking Map",
    description: "Use our interactive map to find free and paid parking spots in Paris.",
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
      <main className="flex-1 pt-16 md:pt-20" role="main" aria-label="Parking finder map">
        <MapContainerComponent />
      </main>
    </div>
  );
}
