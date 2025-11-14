"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AddressSearch } from "@/components/address-search"
import { FaCar, FaMotorcycle, FaTruck, FaBatteryFull, FaWheelchair, FaCreditCard, FaHeart } from "react-icons/fa"
import { HelpCircle } from "lucide-react"
import type { ParkingStatistics } from "@/components/map-mapbox"

// Dynamically import the map component with SSR disabled
const DynamicMap = dynamic(
  () => import("./map-mapbox").then((mod) => mod.MapMapbox),
  {
    ssr: false,
    loading: () => (
      <div className="flex-1 bg-muted flex items-center justify-center">
        <div className="text-muted-foreground">Chargement de la carte...</div>
      </div>
    ),
  }
)

export function MapContainerComponent() {
  const [center, setCenter] = useState<{ longitude: number; latitude: number } | null>(null)
  const [recenterKey, setRecenterKey] = useState(0)
  const [enabledFilters, setEnabledFilters] = useState<string[]>(["car", "LIVRAISON"])
  const [statistics, setStatistics] = useState<ParkingStatistics | null>(null)
  const [showMoreStats, setShowMoreStats] = useState(false)

  const handleAddressSelect = (coordinates: { longitude: number; latitude: number } | null) => {
    setCenter(coordinates)
    // Increment key to force update even if coordinates are the same
    if (coordinates) {
      setRecenterKey((prev) => prev + 1)
    }
  }

  const toggleFilter = (filter: string) => {
    setEnabledFilters((prev) => {
      if (prev.includes(filter)) {
        return prev.filter((f) => f !== filter)
      } else {
        return [...prev, filter]
      }
    })
  }

  return (
    <div className="mx-auto max-w-7xl px-6 h-[calc(100vh-5rem)] flex relative">
      {/* Left Sidebar */}
      <aside className="w-80 bg-card border-r border-border overflow-y-auto flex flex-col">
        <Card className="border-0 shadow-none h-full rounded-none flex flex-col">
          <CardContent className="flex flex-col flex-1">
            <div className="space-y-4 flex-1">
              <div className="text-sm text-muted-foreground leading-relaxed pb-2 border-b border-border">
                Ce site vous permet de rapidement identifier les zones qui proposent le plus grand nombre de places de parking afin de maximiser vos chances de trouver une place rapidement. Bonne chance...
              </div>
              <AddressSearch onAddressSelect={handleAddressSelect} />
              
              {/* Filter Section */}
              <div className="space-y-2">
                <h3 className="text-sm font-medium text-foreground">Filtrer par catégorie</h3>
                <div className="flex flex-col gap-2">
                  <div className="flex flex-row gap-2">
                    <Button
                      variant={enabledFilters.includes("car") ? "default" : "outline"}
                      onClick={() => toggleFilter("car")}
                      className="flex-1 justify-center gap-2"
                    >
                      <FaCar className="h-4 w-4" />
                      Voiture
                    </Button>
                    <Button
                      variant={enabledFilters.includes("2 roues") ? "default" : "outline"}
                      onClick={() => toggleFilter("2 roues")}
                      className="flex-1 justify-center gap-2"
                    >
                      <FaMotorcycle className="h-4 w-4" />
                      Deux-roues
                    </Button>
                  </div>
                  <div className="flex flex-row gap-2">
                    <Button
                      variant={enabledFilters.includes("LIVRAISON") ? "default" : "outline"}
                      onClick={() => toggleFilter("LIVRAISON")}
                      className="flex-1 justify-center gap-2"
                    >
                      <FaTruck className="h-4 w-4" />
                      Livraison
                    </Button>
                    <Button
                      variant={enabledFilters.includes("ELECTRIQUE") ? "default" : "outline"}
                      onClick={() => toggleFilter("ELECTRIQUE")}
                      className="flex-1 justify-center gap-2"
                    >
                      <FaBatteryFull className="h-4 w-4" />
                      Électrique
                    </Button>
                  </div>
                  <div className="flex flex-row gap-2">
                    <Button
                      variant={enabledFilters.includes("PAYANT MIXTE") ? "default" : "outline"}
                      onClick={() => toggleFilter("PAYANT MIXTE")}
                      className="flex-1 justify-center gap-2 relative"
                    >
                      <FaCreditCard className="h-4 w-4" />
                      Payant
                      <div 
                        className="relative inline-flex items-center group"
                        onClick={(e) => e.stopPropagation()}
                        onMouseDown={(e) => e.stopPropagation()}
                      >
                        <HelpCircle className="h-4 w-4 cursor-help" />
                        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-popover border border-border rounded-md shadow-lg text-xs text-foreground whitespace-normal w-64 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 pointer-events-none">
                          Payant du lundi au samedi, de 9h à 20h, avec une durée maximale de stationnement de 6 heures consécutives pour les visiteurs. Gratuit le reste du temps.
                          <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1 border-4 border-transparent border-t-popover"></div>
                        </div>
                      </div>
                    </Button>
                    <Button
                      variant={enabledFilters.includes("HANDICAP") ? "default" : "outline"}
                      onClick={() => toggleFilter("HANDICAP")}
                      className="flex-1 justify-center gap-2"
                    >
                      <FaWheelchair className="h-4 w-4" />
                      Handicap
                    </Button>
                  </div>
                </div>
              </div>

              {/* Statistics Section */}
              {statistics && (
                <div className="space-y-2 pt-4 border-t border-border">
                  <h3 className="text-sm font-medium text-foreground">Statistiques</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Sélectionnées</span>
                      <span className="font-medium text-foreground">{statistics.selected.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Visibles</span>
                      <span className="font-medium text-foreground">{statistics.visible.toLocaleString()}</span>
                    </div>
                    {showMoreStats && (
                      <>
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">Total</span>
                          <span className="font-medium text-foreground">{statistics.total.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">Gratuites</span>
                          <span className="font-medium text-foreground">{statistics.free.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">Livraison</span>
                          <span className="font-medium text-foreground">{statistics.livraison.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">Deux-roues</span>
                          <span className="font-medium text-foreground">{statistics.deuxRoues.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">Électriques</span>
                          <span className="font-medium text-foreground">{statistics.electrique.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">Handicapées</span>
                          <span className="font-medium text-foreground">{statistics.handicap.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">Payantes mixtes</span>
                          <span className="font-medium text-foreground">{statistics.payantMixte.toLocaleString()}</span>
                        </div>
                      </>
                    )}
                    <Button
                      variant="ghost"
                      onClick={() => setShowMoreStats(!showMoreStats)}
                      className="w-full mt-2 text-xs"
                    >
                      {showMoreStats ? "Moins" : "Plus"}
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Content */}
            <div className="pt-6 mt-auto border-t border-border">
              <div className="flex flex-col items-center gap-4 text-center text-sm text-muted-foreground">
                <div className="flex flex-col items-center gap-2">
                  <p className="flex items-center gap-2">
                    Fait avec <FaHeart className="h-3 w-3 text-red-500" /> à Paris, France
                    <span className="inline-flex items-center h-3 w-4 rounded-sm overflow-hidden border border-border/50">
                      <span className="w-1/3 h-full bg-[#002654]"></span>
                      <span className="w-1/3 h-full bg-white"></span>
                      <span className="w-1/3 h-full bg-[#ED2939]"></span>
                    </span>
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
                  <p>© {new Date().getFullYear()} Trouver une place</p>
                  <a
                    href="https://opendata.paris.fr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-foreground transition-colors"
                  >
                    Alimenté par les données ouvertes de Paris
                  </a>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </aside>

      {/* Map */}
      <DynamicMap 
        center={center} 
        recenterKey={recenterKey} 
        enabledFilters={enabledFilters}
        onStatisticsChange={setStatistics}
      />
    </div>
  )
}

