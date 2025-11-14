import type { Metadata } from "next";
import { Header } from "@/components/header";
import { FAQContent } from "./faq-content";

export const metadata: Metadata = {
  title: "FAQ - Questions fréquentes sur le stationnement à Paris",
  description: "Réponses aux questions fréquentes sur le stationnement à Paris. Comment trouver une place de parking, comprendre les zones bleues, éviter les amendes, et utiliser notre carte de stationnement.",
  keywords: [
    "FAQ parking Paris",
    "questions stationnement Paris",
    "comment se garer Paris",
    "zones bleues Paris",
    "amendes stationnement Paris",
    "règles stationnement Paris"
  ],
  openGraph: {
    title: "FAQ - Questions fréquentes sur le stationnement à Paris",
    description: "Réponses aux questions fréquentes sur le stationnement à Paris. Comment trouver une place de parking, comprendre les zones bleues, éviter les amendes.",
  },
};

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <FAQContent />
    </div>
  );
}
