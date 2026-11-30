"use client"

import { useState, useEffect } from "react"
import dynamic from "next/dynamic"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AddressSearch } from "@/components/address-search"
import { FaCar, FaMotorcycle, FaTruck, FaBatteryFull, FaWheelchair, FaCreditCard, FaHeart, FaQuestionCircle } from "react-icons/fa"
import { HelpCircle, Menu, X, AlertTriangle, PlugZap } from "lucide-react"
import Link from "next/link"
import type { ParkingStatistics } from "@/components/map-mapbox"
import { useLanguage } from "@/components/language-provider"
import { translations } from "@/lib/translations"

/**
 * Loading component displayed while the map is being loaded.
 * Uses language context to display localized loading message.
 */
function MapLoading() {
  const { language } = useLanguage()
  const t = translations[language]
  return (
    <div className="flex-1 bg-muted flex items-center justify-center">
      <div className="text-muted-foreground">{t.map.loading}</div>
    </div>
  )
}

/**
 * Dynamically imports the map component with SSR disabled.
 * This is necessary because MapLibre GL requires browser APIs.
 */
const DynamicMap = dynamic(
  () => import("./map-mapbox").then((mod) => mod.MapMapbox),
  {
    ssr: false,
    loading: () => <MapLoading />,
  }
)

/**
 * Main container component for the parking map interface.
 * Manages filters, address search, statistics, and responsive sidebar.
 * 
 * Features:
 * - Address search with geocoding
 * - Parking type filters (car, motorcycle, delivery, electric, handicap, paid)
 * - Real-time statistics display
 * - Responsive sidebar (mobile/desktop)
 * - Dataset date display
 */
export function MapContainerComponent() {
  const { language } = useLanguage()
  const t = translations[language]
  const [center, setCenter] = useState<{ longitude: number; latitude: number } | null>(null)
  const [recenterKey, setRecenterKey] = useState(0)
  const [enabledFilters, setEnabledFilters] = useState<string[]>(["car", "LIVRAISON", "PAYANT MIXTE"])
  const [statistics, setStatistics] = useState<ParkingStatistics | null>(null)
  const [showMoreStats, setShowMoreStats] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [datasetDate, setDatasetDate] = useState<string | null>(null)
  const [showChargingStations, setShowChargingStations] = useState(false)

  /**
   * Detects if the user is on a mobile/tablet device.
   * Closes sidebar automatically when resizing to desktop.
   */
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024) // lg breakpoint
      // Close sidebar on mobile when resizing to desktop
      if (window.innerWidth >= 1024) {
        setSidebarOpen(false)
      }
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  /**
   * Handles sidebar behavior on mobile devices.
   * Prevents body scroll when sidebar is open and closes sidebar when clicking outside.
   */
  useEffect(() => {
    if (sidebarOpen && isMobile) {
      // Prevent body scroll when sidebar is open
      document.body.style.overflow = 'hidden'
      
      const handleClickOutside = (e: MouseEvent) => {
        const target = e.target as HTMLElement
        // Don't close if clicking inside sidebar, on toggle button, or on clear button
        if (
          !target.closest('aside') && 
          !target.closest('[data-sidebar-toggle]') &&
          !target.closest('[data-prevent-sidebar-close]')
        ) {
          setSidebarOpen(false)
        }
      }
      document.addEventListener('click', handleClickOutside)
      return () => {
        document.removeEventListener('click', handleClickOutside)
        document.body.style.overflow = ''
      }
    } else {
      document.body.style.overflow = ''
    }
  }, [sidebarOpen, isMobile])


  /**
   * Fetches the dataset modification date from static file.
   * Displays when the parking data was last updated (build date).
   */
  useEffect(() => {
    const fetchDatasetDate = async () => {
      try {
        // Fetch from static file (generated at build time)
        const response = await fetch('/data/metadata.json')
        if (response.ok) {
          const data = await response.json()
          if (data.date) {
            setDatasetDate(data.date)
          }
        }
      } catch (error) {
        console.error('Error fetching dataset date:', error)
      }
    }
    fetchDatasetDate()
  }, [])

  /**
   * Handles address selection from the address search component.
   * Updates map center and forces recentering by incrementing the key.
   * Manages sidebar visibility based on the action type.
   */
  const handleAddressSelect = (
    coordinates: { longitude: number; latitude: number } | null,
    action: 'select' | 'recenter' | 'clear'
  ) => {
    setCenter(coordinates)
    // Increment key to force update even if coordinates are the same
    if (coordinates) {
      setRecenterKey((prev) => prev + 1)
    }
    
    // Handle sidebar visibility on mobile based on action
    if (isMobile) {
      if (action === 'select' || action === 'recenter') {
        // Hide sidebar when selecting or recentering an address
        setSidebarOpen(false)
      } else if (action === 'clear') {
        // Explicitly keep sidebar open when clearing (don't change state)
        // The sidebar state remains unchanged - this is intentional
      }
    }
  }

  /**
   * Toggles a parking filter on/off.
   * Special handling for "2 roues" filter which is exclusive (only one filter at a time).
   */
  const toggleFilter = (filter: string) => {
    setEnabledFilters((prev) => {
      // Special handling for "2 roues" - it should be exclusive
      if (filter === "2 roues") {
        // If "2 roues" is already selected, deselect it
        if (prev.includes("2 roues")) {
          return prev.filter((f) => f !== "2 roues")
        } else {
          // If selecting "2 roues", deselect everything else
          return ["2 roues"]
        }
      } else {
        // If selecting any other filter while "2 roues" is active, deselect "2 roues" first
        const withoutTwoRoues = prev.filter((f) => f !== "2 roues")
        if (withoutTwoRoues.includes(filter)) {
          return withoutTwoRoues.filter((f) => f !== filter)
        } else {
          return [...withoutTwoRoues, filter]
        }
      }
    })
  }

  return (
    <div className="mx-auto max-w-7xl px-4 md:px-6 h-[calc(100vh-5rem)] flex relative">
      {/* Sidebar Toggle Button - Mobile/Tablet */}
      {isMobile && (
        <Button
          data-sidebar-toggle
          variant="outline"
          size="icon"
          className={`${
            // Pinned to the map while closed so it doesn't float over the guide below;
            // fixed while open so it stays above the sidebar overlay.
            sidebarOpen ? "fixed top-[4.5rem] md:top-24" : "absolute top-2 md:top-4"
          } left-4 z-50 lg:hidden bg-background/90 backdrop-blur-sm shadow-md`}
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label="Toggle sidebar"
        >
          {sidebarOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </Button>
      )}

      {/* Backdrop Overlay - Mobile/Tablet */}
      {isMobile && sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Left Sidebar */}
      <aside
        className={`
          fixed lg:static
          top-0 left-0
          w-80 h-full lg:h-auto
          bg-card border-r border-border
          overflow-y-auto flex flex-col
          z-50 lg:z-auto
          transform transition-transform duration-300 ease-in-out
          ${sidebarOpen || !isMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <Card className="border-0 shadow-none h-full rounded-none flex flex-col">
          <CardContent className="flex flex-col flex-1">
            {/* Close button for mobile */}
            {isMobile && (
              <div className="flex justify-end mb-4 lg:hidden">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setSidebarOpen(false)}
                  aria-label="Close sidebar"
                  className="h-8 w-8"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            )}
            <div className="space-y-4 flex-1">
              <div className="text-sm text-muted-foreground leading-relaxed pb-2 border-b border-border">
                {t.map.description}
              </div>
              <div className="p-3 bg-card border border-border rounded-lg">
                <p className="text-xs text-muted-foreground leading-relaxed flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-yellow-500 flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>{t.map.importantLabel}:</strong> {t.map.mapDisclaimer}
                  </span>
                </p>
              </div>
              <AddressSearch onAddressSelect={handleAddressSelect} />
              
              {/* Filter Section */}
              <div className="space-y-2">
                <h3 className="text-sm font-medium text-foreground">{t.map.filterByCategory}</h3>
                <div className="flex flex-col gap-2">
                  <div className="flex flex-row gap-2">
                    <Button
                      variant={enabledFilters.includes("car") ? "default" : "outline"}
                      onClick={() => toggleFilter("car")}
                      className="flex-1 justify-center gap-2"
                    >
                      <FaCar className="h-4 w-4" />
                      {t.map.car}
                    </Button>
                    <Button
                      variant={enabledFilters.includes("2 roues") ? "default" : "outline"}
                      onClick={() => toggleFilter("2 roues")}
                      className="flex-1 justify-center gap-2"
                    >
                      <FaMotorcycle className="h-4 w-4" />
                      {t.map.motorcycle}
                    </Button>
                  </div>
                  <div className="flex flex-row gap-2">
                    <Button
                      variant={enabledFilters.includes("LIVRAISON") ? "default" : "outline"}
                      onClick={() => toggleFilter("LIVRAISON")}
                      className="flex-1 justify-center gap-2"
                    >
                      <FaTruck className="h-4 w-4" />
                      {t.map.delivery}
                    </Button>
                    <Button
                      variant={enabledFilters.includes("ELECTRIQUE") ? "default" : "outline"}
                      onClick={() => toggleFilter("ELECTRIQUE")}
                      className="flex-1 justify-center gap-2"
                    >
                      <FaBatteryFull className="h-4 w-4" />
                      {t.map.electric}
                    </Button>
                  </div>
                  <div className="flex flex-row gap-2">
                    <Button
                      variant={enabledFilters.includes("PAYANT MIXTE") ? "default" : "outline"}
                      onClick={() => toggleFilter("PAYANT MIXTE")}
                      className="flex-1 justify-center gap-2 relative"
                    >
                      <FaCreditCard className="h-4 w-4" />
                      {t.map.paid}
                      <div 
                        className="relative inline-flex items-center group"
                        onClick={(e) => e.stopPropagation()}
                        onMouseDown={(e) => e.stopPropagation()}
                      >
                        <HelpCircle className="h-4 w-4 cursor-help" />
                        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-popover border border-border rounded-md shadow-lg text-xs text-foreground whitespace-normal w-64 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 pointer-events-none">
                          {t.map.paidTooltip}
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
                      {t.map.handicap}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Optional layers */}
              <div className="space-y-2">
                <h3 className="text-sm font-medium text-foreground">{t.map.layers}</h3>
                <Button
                  variant={showChargingStations ? "default" : "outline"}
                  onClick={() => setShowChargingStations((v) => !v)}
                  aria-pressed={showChargingStations}
                  className="w-full justify-center gap-2"
                >
                  <PlugZap className="h-4 w-4" />
                  {t.map.chargingStations.toggle}
                </Button>
                {showChargingStations && (
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#16a34a] border border-white" />
                      {t.map.chargingStations.legendNormal}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#0d9488] border border-white" />
                      {t.map.chargingStations.legendFast}
                    </span>
                  </div>
                )}
              </div>

              {/* Statistics Section */}
              {statistics && (
                <div className="space-y-2 pt-4 border-t border-border">
                  <h3 className="text-sm font-medium text-foreground">{t.map.statistics}</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">{t.map.selected}</span>
                      <span className="font-medium text-foreground">{statistics.selected.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">{t.map.visible}</span>
                      <span className="font-medium text-foreground">{statistics.visible.toLocaleString()}</span>
                    </div>
                    {showMoreStats && (
                      <>
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">{t.map.total}</span>
                          <span className="font-medium text-foreground">{statistics.total.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">{t.map.free}</span>
                          <span className="font-medium text-foreground">{statistics.free.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">{t.map.deliveryStats}</span>
                          <span className="font-medium text-foreground">{statistics.livraison.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">{t.map.motorcycleStats}</span>
                          <span className="font-medium text-foreground">{statistics.deuxRoues.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">{t.map.electricStats}</span>
                          <span className="font-medium text-foreground">{statistics.electrique.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">{t.map.handicapStats}</span>
                          <span className="font-medium text-foreground">{statistics.handicap.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">{t.map.paidMixed}</span>
                          <span className="font-medium text-foreground">{statistics.payantMixte.toLocaleString()}</span>
                        </div>
                      </>
                    )}
                    <Button
                      variant="ghost"
                      onClick={() => setShowMoreStats(!showMoreStats)}
                      className="w-full mt-2 text-xs"
                    >
                      {showMoreStats ? t.map.less : t.map.more}
                    </Button>
                    <Link href="/faq" className="w-full">
                      <Button
                        variant="outline"
                        className="w-full mt-2 gap-2"
                      >
                        <FaQuestionCircle className="h-4 w-4" />
                        {t.map.faqButton}
                      </Button>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Content */}
            <div className="pt-6 mt-auto border-t border-border">
              <div className="flex flex-col items-center gap-4 text-center text-sm text-muted-foreground">
                <div className="flex flex-col items-center gap-2">
                  <p className="flex items-center gap-2">
                    {t.footer.madeWith} <FaHeart className="h-3 w-3 text-red-500" /> {t.footer.inParis}
                    <span className="inline-flex items-center h-3 w-4 rounded-sm overflow-hidden border border-border/50">
                      <span className="w-1/3 h-full bg-[#002654]"></span>
                      <span className="w-1/3 h-full bg-white"></span>
                      <span className="w-1/3 h-full bg-[#ED2939]"></span>
                    </span>
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
                  <p>© {new Date().getFullYear()} {t.footer.copyright}</p>
                  <a
                    href="/faq"
                    className="hover:text-foreground transition-colors"
                  >
                    FAQ
                  </a>
                  <span>
                    <a
                      href="https://opendata.paris.fr"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-foreground transition-colors"
                    >
                      {t.footer.poweredBy}
                    </a>
                    {datasetDate && (
                      <>
                        {' '}({t.footer.datasetDate} {new Date(datasetDate).toLocaleDateString(language === 'zh' ? 'zh-CN' : language === 'ru' ? 'ru-RU' : language === 'es' ? 'es-ES' : language === 'pt' ? 'pt-PT' : language === 'fr' ? 'fr-FR' : 'en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })})
                      </>
                    )}
                  </span>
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
        showChargingStations={showChargingStations}
      />
    </div>
  )
}

