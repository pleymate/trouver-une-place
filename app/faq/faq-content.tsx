"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/components/language-provider";
import { translations } from "@/lib/translations";
import Link from "next/link";

export function FAQContent() {
  const { language } = useLanguage();
  const t = translations[language];
  const faqs = t.faq.items;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq: { question: string; answer: string }) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
      <main className="mx-auto max-w-4xl px-4 md:px-6 pt-20 md:pt-24 pb-16 md:pb-24">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-primary/90 to-primary/70 bg-clip-text text-transparent">
            {t.faq.title}
          </h1>
          <p className="text-lg text-muted-foreground">
            {t.faq.subtitle}
          </p>
          <div className="mt-4 p-4 bg-card border border-border rounded-lg">
            <p className="text-sm text-muted-foreground">
              <strong>{t.faq.importantLabel}:</strong> {t.faq.importantText}
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {faqs.map((faq: { question: string; answer: string; source?: { text: string; url: string } | null }, index: number) => (
            <Card key={index} className="border-border">
              <CardHeader>
                <CardTitle className="text-lg md:text-xl">{faq.question}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-3">{faq.answer}</p>
                {faq.source && (
                  <div className="mt-3 pt-3 border-t border-border">
                    <p className="text-xs text-muted-foreground">
                      {t.faq.sourceLabel}:{" "}
                      <a
                        href={faq.source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        {faq.source.text}
                      </a>
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 p-6 bg-card border border-border rounded-lg">
          <h2 className="text-2xl font-semibold mb-4">{t.faq.needHelpTitle}</h2>
          <p className="text-muted-foreground mb-4">
            {t.faq.needHelpText.includes("carte interactive") ? (
              <>
                Consultez notre <Link href="/" className="text-primary hover:underline">carte interactive de stationnement</Link> pour trouver une place de parking à Paris.
              </>
            ) : t.faq.needHelpText.includes("interactive parking map") ? (
              <>
                Check out our <Link href="/" className="text-primary hover:underline">interactive parking map</Link> to find a parking spot in Paris.
              </>
            ) : t.faq.needHelpText.includes("交互式停车地图") ? (
              <>
                查看我们的<Link href="/" className="text-primary hover:underline">交互式停车地图</Link>，在巴黎找到停车位。
              </>
            ) : t.faq.needHelpText.includes("интерактивную карту парковки") ? (
              <>
                Проверьте нашу <Link href="/" className="text-primary hover:underline">интерактивную карту парковки</Link>，чтобы найти место для парковки в Париже.
              </>
            ) : t.faq.needHelpText.includes("mapa interactivo") ? (
              <>
                Consulte nuestro <Link href="/" className="text-primary hover:underline">mapa interactivo de estacionamiento</Link> para encontrar una plaza de aparcamiento en París.
              </>
            ) : t.faq.needHelpText.includes("mapa interativo") ? (
              <>
                Consulte nosso <Link href="/" className="text-primary hover:underline">mapa interativo de estacionamento</Link> para encontrar uma vaga de estacionamento em Paris.
              </>
            ) : (
              t.faq.needHelpText
            )}
          </p>
          <p className="text-sm text-muted-foreground">
            {t.faq.officialSourceText}{" "}
            <a href="https://www.paris.fr/pages/stationnement-123" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
              {t.faq.officialSourceLink}
            </a>.
          </p>
        </div>
      </main>
    </>
  );
}

