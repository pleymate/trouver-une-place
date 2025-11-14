import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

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

const faqs = [
  {
    question: "Comment trouver une place de parking à Paris ?",
    answer: "Utilisez notre carte interactive de stationnement pour trouver une place de parking à Paris. Recherchez par adresse, filtrez par catégorie (gratuit, payant, électrique, handicap, livraison, deux-roues), et consultez les zones avec le plus de places disponibles. Notre guide vous aide à identifier rapidement les meilleures zones pour se garer."
  },
  {
    question: "Quelles sont les zones de stationnement gratuites à Paris ?",
    answer: "Les places de parking gratuites à Paris sont indiquées sur notre carte. Vous pouvez filtrer pour voir uniquement les places gratuites. Notez que certaines zones peuvent être gratuites en dehors des heures de pointe ou le dimanche. Consultez toujours les panneaux de signalisation sur place pour confirmer les horaires."
  },
  {
    question: "Comment fonctionne le stationnement payant à Paris ?",
    answer: "Le stationnement payant à Paris fonctionne généralement du lundi au samedi, de 9h à 20h, avec une durée maximale de 6 heures consécutives pour les visiteurs. En dehors de ces horaires et le dimanche, le stationnement est généralement gratuit. Utilisez notre carte pour identifier les zones de stationnement payant."
  },
  {
    question: "Où puis-je me garer avec un véhicule électrique à Paris ?",
    answer: "Paris dispose de nombreuses places de stationnement réservées aux véhicules électriques. Utilisez notre filtre 'Électrique' sur la carte pour voir toutes les places de parking électrique disponibles. Ces places permettent souvent de recharger votre véhicule pendant le stationnement."
  },
  {
    question: "Comment éviter les amendes de stationnement à Paris ?",
    answer: "Pour éviter les amendes : respectez les horaires de stationnement payant, vérifiez les restrictions (livraison, handicap, deux-roues), ne vous garez pas sur les passages piétons ou les arrêts de bus, et consultez toujours les panneaux de signalisation. Notre carte vous aide à identifier les zones autorisées."
  },
  {
    question: "Qu'est-ce qu'une zone bleue à Paris ?",
    answer: "Les zones bleues sont des zones de stationnement réglementé où vous devez utiliser un disque de stationnement. Le stationnement est généralement limité à 1h30 ou 2h. Ces zones sont indiquées par des panneaux bleus. Consultez notre carte pour localiser ces zones."
  },
  {
    question: "Puis-je me garer gratuitement le dimanche à Paris ?",
    answer: "Oui, le stationnement est généralement gratuit le dimanche à Paris, ainsi que les jours fériés. Cependant, certaines zones peuvent avoir des restrictions spécifiques. Consultez toujours les panneaux de signalisation sur place pour confirmer."
  },
  {
    question: "Comment utiliser la carte de stationnement ?",
    answer: "Notre carte interactive vous permet de rechercher une adresse, de filtrer par type de stationnement (gratuit, payant, électrique, handicap, livraison, deux-roues), et de voir les statistiques en temps réel. Cliquez sur les zones de la carte pour voir le nombre de places disponibles dans chaque zone."
  },
  {
    question: "Où trouver un parking pour personnes handicapées à Paris ?",
    answer: "Les places de parking réservées aux personnes handicapées sont indiquées sur notre carte avec le filtre 'Handicap'. Ces places nécessitent une carte de stationnement pour personnes handicapées. Respectez toujours ces emplacements réservés."
  },
  {
    question: "Les données de stationnement sont-elles mises à jour en temps réel ?",
    answer: "Nos données proviennent des données ouvertes de Paris et sont mises à jour régulièrement. La carte montre les emplacements de stationnement disponibles, mais la disponibilité réelle peut varier selon l'heure et le jour. Consultez toujours les panneaux sur place pour confirmer la disponibilité."
  }
];

export default function FAQPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
      <main className="mx-auto max-w-4xl px-4 md:px-6 py-16 md:py-24">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-primary/90 to-primary/70 bg-clip-text text-transparent">
            Questions fréquentes sur le stationnement à Paris
          </h1>
          <p className="text-lg text-muted-foreground">
            Trouvez des réponses aux questions les plus courantes sur le stationnement à Paris et l'utilisation de notre carte interactive.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <Card key={index} className="border-border">
              <CardHeader>
                <CardTitle className="text-lg md:text-xl">{faq.question}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 p-6 bg-card border border-border rounded-lg">
          <h2 className="text-2xl font-semibold mb-4">Besoin d'aide supplémentaire ?</h2>
          <p className="text-muted-foreground mb-4">
            Consultez notre <a href="/" className="text-primary hover:underline">carte interactive de stationnement</a> pour trouver une place de parking à Paris, ou notre <a href="/guide" className="text-primary hover:underline">guide complet du stationnement</a> pour plus d'informations.
          </p>
        </div>
      </main>
    </div>
  );
}

