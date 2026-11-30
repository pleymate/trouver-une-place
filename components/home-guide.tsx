import Link from "next/link"
import stats from "@/lib/data/stats.json"

/**
 * Server-rendered guide shown below the map on the home page.
 *
 * The map itself is rendered client-side only, so without this section the
 * home page would contain almost no text for search engines. Figures come
 * from lib/data/stats.json, generated at build time by scripts/generate-stats.js,
 * so they follow every dataset update automatically.
 */

const nf = new Intl.NumberFormat("fr-FR")

const REGIMES: Array<{ key: string; label: string; text: string }> = [
  {
    key: "PAYANT MIXTE",
    label: "Stationnement payant",
    text: "Places payantes pour les visiteurs et les résidents, en général du lundi au samedi de 9h à 20h.",
  },
  {
    key: "GRATUIT",
    label: "Stationnement gratuit",
    text: "Places où l'on peut se garer sans payer, peu nombreuses et vite prises.",
  },
  {
    key: "ELECTRIQUE",
    label: "Recharge électrique",
    text: "Places réservées aux véhicules électriques en charge.",
  },
  {
    key: "GIG/GIC",
    label: "Places handicap (GIG/GIC)",
    text: "Places réservées aux titulaires de la carte mobilité inclusion stationnement.",
  },
  {
    key: "LIVRAISON",
    label: "Aires de livraison",
    text: "Emplacements dédiés aux livraisons, à ne pas utiliser pour stationner.",
  },
  {
    key: "2 ROUES",
    label: "Deux-roues",
    text: "Places pour motos, scooters et vélos.",
  },
]

function formatDate(iso: string | null): string | null {
  if (!iso) return null
  const date = new Date(`${iso}T00:00:00Z`)
  if (Number.isNaN(date.getTime())) return null
  return new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeZone: "UTC" }).format(date)
}

export function HomeGuide() {
  const byRegime = stats.placesByRegime as Record<string, number>
  const updated = formatDate(stats.dataDate)

  return (
    <section
      aria-labelledby="guide-title"
      className="mx-auto max-w-4xl px-4 md:px-6 py-12 md:py-16 text-foreground"
    >
      <h1 id="guide-title" className="text-3xl md:text-4xl font-bold mb-4">
        Trouver une place de parking à Paris
      </h1>
      <p className="text-lg text-muted-foreground leading-relaxed mb-8">
        Trouver une place est une carte gratuite de tous les emplacements de stationnement de
        Paris : {nf.format(stats.streetPlaces)} places sur la voie publique et{" "}
        {nf.format(stats.structurePlaces)} places dans {nf.format(stats.structures)} parkings
        souterrains. Cherchez une adresse, choisissez le type de place qui vous intéresse et
        repérez les rues où vous avez le plus de chances de vous garer.
      </p>

      <h2 className="text-2xl font-semibold mb-4">Les places de stationnement à Paris, par catégorie</h2>
      <dl className="grid gap-4 sm:grid-cols-2 mb-10">
        {REGIMES.filter((r) => byRegime[r.key]).map((r) => (
          <div key={r.key} className="rounded-lg border border-border bg-card p-4">
            <dt className="font-medium">
              {r.label} : {nf.format(byRegime[r.key])} places
            </dt>
            <dd className="text-sm text-muted-foreground mt-1">{r.text}</dd>
          </div>
        ))}
      </dl>

      <h2 className="text-2xl font-semibold mb-4">Comment utiliser la carte</h2>
      <ol className="list-decimal pl-6 space-y-2 text-muted-foreground mb-10">
        <li>Tapez une adresse, un monument ou un quartier dans la barre de recherche.</li>
        <li>Cochez les catégories de places qui vous concernent : gratuit, payant, électrique, handicap, livraison ou deux-roues.</li>
        <li>Sur la carte de chaleur, les zones orange et rouges concentrent le plus de places.</li>
        <li>Survolez (ou touchez) un parking souterrain pour voir son nombre de places et l&apos;adresse de son entrée.</li>
      </ol>

      <h2 className="text-2xl font-semibold mb-4">D&apos;où viennent les données ?</h2>
      <p className="text-muted-foreground leading-relaxed mb-4">
        Les emplacements proviennent des jeux de données ouverts de la Ville de Paris, publiés sur{" "}
        <a
          href="https://opendata.paris.fr"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline"
        >
          opendata.paris.fr
        </a>
        .{updated ? ` Dernière mise à jour des données : ${updated}.` : ""} La carte montre où se
        trouvent les places, pas si elles sont libres en ce moment.
      </p>
      <p className="text-muted-foreground leading-relaxed">
        Une question sur les horaires du stationnement payant, les zones bleues ou les amendes ?{" "}
        <Link href="/faq" className="text-primary hover:underline">
          Consultez la FAQ du stationnement à Paris
        </Link>
        .
      </p>
    </section>
  )
}
