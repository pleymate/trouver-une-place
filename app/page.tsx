import { Header } from "@/components/header";
import { MapContainerComponent } from "@/components/map-container";
import { HomeGuide } from "@/components/home-guide";
import type { Metadata } from "next";

/**
 * Page metadata for SEO and social sharing.
 * Title and description come from the root layout defaults.
 */
export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

/**
 * Home page component - main entry point of the application.
 * Displays the header, the interactive parking map and a crawlable guide below it.
 */
export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1 pt-16 md:pt-20">
        <MapContainerComponent />
        <HomeGuide />
      </main>
    </div>
  );
}
