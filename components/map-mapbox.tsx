"use client"

import { useEffect, useState, useRef, useCallback } from "react"
import { useTheme } from "next-themes"
import Map, { Marker, Source, Layer } from "react-map-gl/mapbox"
import type { MapRef } from "react-map-gl/mapbox"
import { PiMapPinSimple } from "react-icons/pi"
import { LuCircleParking } from "react-icons/lu"
import type { GeoJSON } from "geojson"
import { useLanguage } from "@/components/language-provider"
import { translations } from "@/lib/translations"

// Paris coordinates
const PARIS_CENTER = {
  longitude: 2.3522,
  latitude: 48.8566,
}
const DEFAULT_ZOOM = 13
const ADDRESS_ZOOM = 16 // More zoomed in when selecting an address

// Mapbox style URLs
const MAPBOX_STYLES = {
  light: "mapbox://styles/mapbox/light-v11",
  dark: "mapbox://styles/mapbox/dark-v11",
}

// Filter parking data based on enabled filters
function filterParkingData(
  data: GeoJSON.FeatureCollection,
  filters: string[]
): GeoJSON.FeatureCollection {
  if (!data || !data.features) {
    console.log("[DEBUG] filterParkingData: No data or features")
    return { type: "FeatureCollection", features: [] }
  }

  const hasCarFilter = filters.includes("car")
  const hasTwoRouesFilter = filters.includes("2 roues")
  const hasLivraisonFilter = filters.includes("LIVRAISON")
  const hasElectriqueFilter = filters.includes("ELECTRIQUE")
  const hasHandicapFilter = filters.includes("HANDICAP")
  const hasPayantMixteFilter = filters.includes("PAYANT MIXTE")

  console.log("[DEBUG] filterParkingData: Active filters", {
    hasCarFilter,
    hasTwoRouesFilter,
    hasLivraisonFilter,
    hasElectriqueFilter,
    hasHandicapFilter,
    hasPayantMixteFilter,
    inputFeatureCount: data.features.length,
  })

  // If no filters are enabled, show nothing
  if (!hasCarFilter && !hasTwoRouesFilter && !hasLivraisonFilter && !hasElectriqueFilter && !hasHandicapFilter && !hasPayantMixteFilter) {
    console.log("[DEBUG] filterParkingData: No filters enabled")
    return { type: "FeatureCollection", features: [] }
  }

  const filteredFeatures = data.features.filter((feature) => {
    if (!feature.properties) {
      console.log("[DEBUG] filterParkingData: Feature without properties", feature)
      return false
    }

    const regpri = (feature.properties.regpri as string) || ""
    
    // Always exclude LOCATION, AUTOCAR
    if (regpri.includes("LOCATION") || regpri.includes("AUTOCAR")) {
      return false
    }

    // Check if this feature matches any enabled filter
    const isTwoRoues = regpri.includes("2 ROUES")
    const isLivraison = regpri.includes("LIVRAISON")
    const isElectrique = regpri.includes("ELECTRIQUE")
    const isHandicap = regpri.includes("GIG/GIC")
    const isPayantMixte = regpri.includes("PAYANT MIXTE")

    // Match logic: feature matches if it matches any enabled filter
    let matches = false

    // Car filter: matches regular parking (not specialized types)
    if (hasCarFilter && !isTwoRoues && !isLivraison && !isElectrique && !isHandicap && !isPayantMixte) {
      matches = true
    }
    if (hasTwoRouesFilter && isTwoRoues) {
      matches = true
    }
    if (hasLivraisonFilter && isLivraison) {
      matches = true
    }
    if (hasElectriqueFilter && isElectrique) {
      matches = true
    }
    if (hasHandicapFilter && isHandicap) {
      matches = true
    }
    if (hasPayantMixteFilter && isPayantMixte) {
      matches = true
    }

    return matches
  })

  console.log("[DEBUG] filterParkingData: Filtered", {
    inputCount: data.features.length,
    outputCount: filteredFeatures.length,
    sampleRegpri: filteredFeatures[0]?.properties?.regpri,
  })

  return {
    type: "FeatureCollection",
    features: filteredFeatures,
  }
}

// GeoJSON feature properties type
interface ParkingFeatureProperties {
  placal?: number
  plarel?: number
  regpri?: string
  [key: string]: unknown
}

export interface ParkingStatistics {
  total: number
  selected: number
  visible: number
  free: number
  livraison: number
  deuxRoues: number
  electrique: number
  handicap: number
  payantMixte: number
}

interface MapBounds {
  north: number
  south: number
  east: number
  west: number
}

// Check if a point is within bounds
function isPointInBounds(
  longitude: number,
  latitude: number,
  bounds: MapBounds | null
): boolean {
  if (!bounds) return true // If no bounds, consider all points visible
  
  return (
    longitude >= bounds.west &&
    longitude <= bounds.east &&
    latitude >= bounds.south &&
    latitude <= bounds.north
  )
}

// Calculate parking statistics from features
function calculateStatistics(
  allData: GeoJSON.FeatureCollection | null,
  filteredData: GeoJSON.FeatureCollection | null,
  bounds: MapBounds | null = null
): ParkingStatistics {
  const stats: ParkingStatistics = {
    total: 0,
    selected: 0,
    visible: 0,
    free: 0,
    livraison: 0,
    deuxRoues: 0,
    electrique: 0,
    handicap: 0,
    payantMixte: 0,
  }

  // Helper function to count slots in a feature
  const countSlots = (props: ParkingFeatureProperties): number => {
    return Math.max(props?.placal || props?.plarel || 1, 1)
  }

  // Calculate total from all data (excluding LOCATION and AUTOCAR)
  if (allData?.features) {
    allData.features.forEach((feature) => {
      if (!feature.properties) return
      const props = feature.properties as ParkingFeatureProperties
      const regpri = (props.regpri as string) || ""
      
      // Exclude LOCATION and AUTOCAR from total
      if (regpri.includes("LOCATION") || regpri.includes("AUTOCAR")) {
        return
      }

      const slots = countSlots(props)
      stats.total += slots

      // Categorize
      if (regpri.includes("LIVRAISON")) {
        stats.livraison += slots
      } else if (regpri.includes("2 ROUES")) {
        stats.deuxRoues += slots
      } else if (regpri.includes("ELECTRIQUE")) {
        stats.electrique += slots
      } else if (regpri.includes("GIG/GIC")) {
        stats.handicap += slots
      } else if (regpri.includes("PAYANT MIXTE")) {
        stats.payantMixte += slots
      } else {
        // Regular parking (free)
        stats.free += slots
      }
    })
  }

  // Calculate selected from filtered data
  if (filteredData?.features) {
    filteredData.features.forEach((feature) => {
      if (!feature.properties) return
      const props = feature.properties as ParkingFeatureProperties
      const slots = countSlots(props)
      stats.selected += slots

      // Calculate visible (selected features within viewport bounds)
      if (feature.geometry && feature.geometry.type === "Point") {
        const coords = feature.geometry.coordinates
        if (coords && coords.length >= 2) {
          const [lon, lat] = coords as [number, number]
          if (isPointInBounds(lon, lat, bounds)) {
            stats.visible += slots
          }
        }
      }
    })
  }

  return stats
}

interface MapMapboxProps {
  center?: { longitude: number; latitude: number } | null
  recenterKey?: number
  enabledFilters?: string[]
  onStatisticsChange?: (stats: ParkingStatistics) => void
}

// Parking structure properties type
interface ParkingStructureProperties {
  nom?: string
  nb_places?: number
  adress_geo_entrees?: string[]
  [key: string]: unknown
}

export function MapMapbox({ center, recenterKey, enabledFilters = ["car", "LIVRAISON"], onStatisticsChange }: MapMapboxProps) {
  const { theme, resolvedTheme } = useTheme()
  const { language } = useLanguage()
  const t = translations[language]
  const [mounted, setMounted] = useState(false)
  const [parkingData, setParkingData] = useState<GeoJSON.FeatureCollection | null>(null)
  const [allParkingData, setAllParkingData] = useState<GeoJSON.FeatureCollection | null>(null)
  const [loadingParking, setLoadingParking] = useState(false)
  const [parkingStructures, setParkingStructures] = useState<GeoJSON.FeatureCollection | null>(null)
  const [hoveredParking, setHoveredParking] = useState<string | null>(null)
  const [mapBounds, setMapBounds] = useState<MapBounds | null>(null)
  const mapRef = useRef<MapRef>(null)

  // Determine the actual theme (handles system theme)
  const currentTheme = resolvedTheme || theme || "dark"
  const mapStyle = currentTheme === "dark" ? MAPBOX_STYLES.dark : MAPBOX_STYLES.light

  // Apply filters when enabledFilters or allParkingData changes
  useEffect(() => {
    if (allParkingData) {
      console.log("[DEBUG] Filtering data:", {
        totalFeatures: allParkingData.features?.length || 0,
        enabledFilters,
      })
      const filteredData = filterParkingData(allParkingData, enabledFilters)
      console.log("[DEBUG] Filtered result:", {
        filteredFeatures: filteredData.features?.length || 0,
        sampleFeature: filteredData.features?.[0],
      })
      setParkingData(filteredData)
    }
  }, [enabledFilters, allParkingData])

  // Update bounds when map moves
  const handleMapMoveEnd = useCallback(() => {
    if (mapRef.current) {
      const map = mapRef.current.getMap()
      const bounds = map.getBounds()
      setMapBounds({
        north: bounds.getNorth(),
        south: bounds.getSouth(),
        east: bounds.getEast(),
        west: bounds.getWest(),
      })
    }
  }, [])

  // Calculate and notify statistics when data or bounds changes
  useEffect(() => {
    if (onStatisticsChange) {
      const stats = calculateStatistics(allParkingData, parkingData, mapBounds)
      onStatisticsChange(stats)
    }
  }, [allParkingData, parkingData, mapBounds, onStatisticsChange])

  // Fetch parking data from GeoJSON file - load all at once
  useEffect(() => {
    const CACHE_KEY = "parking-data-cache"
    const CACHE_VERSION = "2.2" // Increment to invalidate cache (simplified loading)

    const fetchParkingData = async () => {
      try {
        // Check for cached data first
        const cachedDataStr = localStorage.getItem(CACHE_KEY)
        if (cachedDataStr) {
          try {
            const cached = JSON.parse(cachedDataStr)
            // Check cache version
            if (cached.version === CACHE_VERSION && cached.data) {
              setAllParkingData(cached.data)
              // Apply initial filter
              const filteredCached = filterParkingData(cached.data, enabledFilters)
              setParkingData(filteredCached)
              setLoadingParking(false)
              return // Use cached data, skip fetching
            }
          } catch {
            // Invalid cache, continue to fetch
            console.warn("Invalid cache data, fetching fresh data")
          }
        }

        setLoadingParking(true)

        // Fetch all data at once
        const response = await fetch(`/api/parking`)
        if (!response.ok) {
          throw new Error(`Failed to fetch parking data: ${response.status}`)
        }

        const geoJsonData = await response.json() as GeoJSON.FeatureCollection
        const allFeatures = geoJsonData.features || []

        // Process GeoJSON features - ensure they have required properties for heatmap
        const processedFeatures = allFeatures
          .filter((feature: GeoJSON.Feature) => {
            // Filter out features without geometry or coordinates
            if (!feature.geometry || feature.geometry.type !== "Point") {
              return false
            }
            const coords = feature.geometry.coordinates
            if (!coords || coords.length < 2) {
              return false
            }
            // Validate coordinates are numbers
            const lon = coords[0]
            const lat = coords[1]
            if (typeof lon !== "number" || typeof lat !== "number") {
              return false
            }
            if (isNaN(lon) || isNaN(lat)) {
              return false
            }
            // Ensure feature has properties
            if (!feature.properties) {
              return false
            }
            return true
          })
          .map((feature: GeoJSON.Feature) => {
            const props = feature.properties as ParkingFeatureProperties
            // Calculate weight from placal or plarel (parking count)
            const weight = Math.max(props?.placal || props?.plarel || 1, 1)
            const regpri = props?.regpri || ""
            
            // Ensure properties have weight and regpri for filtering/display
            return {
              ...feature,
              properties: {
                ...props,
                weight: weight,
                regpri: regpri,
              },
            }
          })

        // Create final FeatureCollection
        const finalData: GeoJSON.FeatureCollection = {
          type: "FeatureCollection",
          features: processedFeatures,
        }

        console.log("[DEBUG] Data loaded:", {
          totalFeatures: finalData.features.length,
        })

        // Set all data at once (no intermediate updates to prevent flickering)
        setAllParkingData(finalData)
        // Apply filter to final data
        const filteredFinal = filterParkingData(finalData, enabledFilters)
        setParkingData(filteredFinal)

        // Cache the processed data
        try {
          localStorage.setItem(
            CACHE_KEY,
            JSON.stringify({
              version: CACHE_VERSION,
              data: finalData,
              timestamp: Date.now(),
            })
          )
        } catch (e) {
          console.warn("Failed to cache parking data:", e)
        }
      } catch (error) {
        console.error("Error fetching parking data:", error)
        setParkingData({
          type: "FeatureCollection",
          features: [],
        })
      } finally {
        setLoadingParking(false)
      }
    }

    if (mounted) {
      fetchParkingData()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mounted])

  // Fetch parking structures data
  useEffect(() => {
    const fetchParkingStructures = async () => {
      try {
        const response = await fetch(`/api/parking-structures`)
        if (!response.ok) {
          throw new Error(`Failed to fetch parking structures: ${response.status}`)
        }
        const geoJsonData = await response.json() as GeoJSON.FeatureCollection
        setParkingStructures(geoJsonData)
      } catch (error) {
        console.error("Error fetching parking structures:", error)
        setParkingStructures({ type: "FeatureCollection", features: [] })
      }
    }

    if (mounted) {
      fetchParkingStructures()
    }
  }, [mounted])

  useEffect(() => {
    // Schedule state update asynchronously to avoid cascading renders
    const timer = setTimeout(() => {
      setMounted(true)
    }, 0)
    return () => clearTimeout(timer)
  }, [])

  // Update map style when theme changes
  useEffect(() => {
    if (mapRef.current && mounted) {
      mapRef.current.getMap().setStyle(mapStyle)
    }
  }, [mapStyle, mounted])

  // Center map when center prop changes
  useEffect(() => {
    if (mapRef.current && center && mounted) {
      mapRef.current.flyTo({
        center: [center.longitude, center.latitude],
        zoom: ADDRESS_ZOOM,
        duration: 1000,
      })
      // Update bounds after fly animation completes
      setTimeout(() => {
        handleMapMoveEnd()
      }, 1100)
    }
  }, [center, recenterKey, mounted, handleMapMoveEnd])

  // Get Mapbox token from environment variable
  const mapboxToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || ""

  if (!mounted) {
    return (
      <div className="flex-1 bg-muted flex items-center justify-center">
        <div className="text-muted-foreground">Chargement de la carte...</div>
      </div>
    )
  }

  if (!mapboxToken) {
    return (
      <div className="flex-1 bg-muted flex items-center justify-center">
        <div className="text-center p-4">
          <p className="text-muted-foreground mb-2">Token Mapbox requis</p>
          <p className="text-sm text-muted-foreground">
            Veuillez ajouter NEXT_PUBLIC_MAPBOX_TOKEN à vos variables d&apos;environnement
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 relative">
      <Map
        ref={mapRef}
        mapboxAccessToken={mapboxToken}
        initialViewState={{
          ...PARIS_CENTER,
          zoom: DEFAULT_ZOOM,
        }}
        style={{ width: "100%", height: "100%" }}
        mapStyle={mapStyle}
        scrollZoom={true}
        onMoveEnd={handleMapMoveEnd}
        onLoad={() => {
          // Initialize bounds on load
          handleMapMoveEnd()
        }}
      >
        {/* Parking heatmap layer */}
        {parkingData && parkingData.features && parkingData.features.length > 0 && (() => {
          console.log("[DEBUG] Rendering heatmap:", {
            featureCount: parkingData.features.length,
            hasData: !!parkingData,
            sampleFeature: parkingData.features[0],
            dataType: parkingData.type,
          })
          return (
          <Source 
            id="parking-heatmap" 
            type="geojson" 
            data={parkingData}
            key={`heatmap-${parkingData.features.length}`}
          >
            <Layer
              id="parking-heatmap-layer"
              type="heatmap"
              paint={{
                // Increase the heatmap weight based on parking count
                "heatmap-weight": [
                  "interpolate",
                  ["linear"],
                  ["get", "weight"],
                  0,
                  0,
                  1,
                  0.2,
                  5,
                  0.5,
                  10,
                  0.8,
                  20,
                  1,
                ],
                // Increase the heatmap color weight by zoom level
                "heatmap-intensity": [
                  "interpolate",
                  ["linear"],
                  ["zoom"],
                  0,
                  1,
                  9,
                  1,
                  12,
                  2,
                  15,
                  3,
                ],
                // Color ramp for heatmap
                "heatmap-color": [
                  "interpolate",
                  ["linear"],
                  ["heatmap-density"],
                  0,
                  "rgba(33, 102, 172, 0)",
                  0.2,
                  "rgba(103, 169, 207, 0.5)",
                  0.4,
                  "rgba(209, 229, 240, 0.8)",
                  0.6,
                  "rgba(253, 219, 199, 0.9)",
                  0.8,
                  "rgba(239, 138, 98, 1)",
                  1,
                  "rgba(178, 24, 43, 1)",
                ],
                // Adjust the heatmap radius by zoom level
                "heatmap-radius": [
                  "interpolate",
                  ["linear"],
                  ["zoom"],
                  0,
                  2,
                  9,
                  5,
                  12,
                  15,
                  15,
                  30,
                ],
                // Transition from heatmap to circle layer by zoom level
                "heatmap-opacity": [
                  "interpolate",
                  ["linear"],
                  ["zoom"],
                  0,
                  0.8,
                  9,
                  0.8,
                  12,
                  0.6,
                  15,
                  0.4,
                ],
              }}
            />
          </Source>
          )
        })()}

        {/* Parking structures markers */}
        {parkingStructures?.features?.map((feature, index) => {
          if (feature.geometry.type !== "Point") return null
          const coords = feature.geometry.coordinates
          if (!coords || coords.length < 2) return null
          const [longitude, latitude] = coords as [number, number]
          const props = feature.properties as ParkingStructureProperties
          
          return (
            <Marker
              key={feature.id || `parking-structure-${index}`}
              longitude={longitude}
              latitude={latitude}
              anchor="center"
            >
              <div
                className="relative cursor-pointer group"
                onMouseEnter={() => {
                  setHoveredParking(feature.id as string || `parking-structure-${index}`)
                }}
                onMouseLeave={() => setHoveredParking(null)}
              >
                <LuCircleParking className="h-6 w-6 text-blue-600 dark:text-blue-400 drop-shadow-lg" />
              </div>
            </Marker>
          )
        })}

        {/* Hover tooltip for parking structures */}
        {hoveredParking && parkingStructures && (() => {
          const feature = parkingStructures.features.find(
            (f) => (f.id as string) === hoveredParking || 
            parkingStructures.features.indexOf(f).toString() === hoveredParking.replace('parking-structure-', '')
          )
          if (!feature) return null
          const props = feature.properties as ParkingStructureProperties
          
          const formatAddress = (addresses: string[] | undefined): string => {
            if (!addresses || addresses.length === 0) return "N/A"
            return addresses.join(", ")
          }
          
          if (feature.geometry.type !== "Point") return null
          const coords = feature.geometry.coordinates
          if (!coords || coords.length < 2) return null
          const [longitude, latitude] = coords as [number, number]
          
          return (
            <Marker
              longitude={longitude}
              latitude={latitude}
              anchor="bottom"
            >
              <div className="relative">
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-popover border border-border rounded-md shadow-lg text-xs text-foreground whitespace-normal w-64 z-50 pointer-events-none">
                  <div className="space-y-1">
                    <div className="font-semibold text-foreground">{props.nom || "N/A"}</div>
                    <div className="text-muted-foreground">
                      <div><span className="font-medium">{t.map.parkingStructure.totalPlaces}:</span> {props.nb_places ?? "N/A"}</div>
                      <div className="mt-1">
                        <span className="font-medium">{t.map.parkingStructure.entryAddress}:</span> {formatAddress(props.adress_geo_entrees)}
                      </div>
                    </div>
                  </div>
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1 border-4 border-transparent border-t-popover"></div>
                </div>
              </div>
            </Marker>
          )
        })()}

        {center && (
          <Marker
            longitude={center.longitude}
            latitude={center.latitude}
            anchor="bottom"
          >
            <div className="relative">
              <PiMapPinSimple className="h-8 w-8 text-primary drop-shadow-lg" />
            </div>
          </Marker>
        )}
      </Map>
      {loadingParking && (
        <div className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm px-4 py-3 rounded-md shadow-lg border border-border">
          <div className="flex items-center gap-2">
            <div className="animate-spin h-4 w-4 border-2 border-primary border-t-transparent rounded-full" />
            <div className="text-sm font-medium text-foreground">Chargement des données de stationnement...</div>
          </div>
        </div>
      )}
    </div>
  )
}

