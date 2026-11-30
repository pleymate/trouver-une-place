import type { Metadata } from "next";
import { Header } from "@/components/header";
import { FAQContent } from "./faq-content";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://trouveruneplace.com";

const title = "FAQ stationnement à Paris : horaires, zones bleues, amendes";
const description =
  "Réponses aux questions fréquentes sur le stationnement à Paris : trouver une place gratuite, horaires du payant, zones bleues, amendes, places handicap et électriques.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/faq",
  },
  openGraph: {
    title,
    description,
    url: "/faq",
  },
  twitter: {
    title,
    description,
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "FAQ", item: `${SITE_URL}/faq` },
  ],
};

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Header />
      <FAQContent />
    </div>
  );
}
