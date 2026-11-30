"use client"

import { useEffect, useState, useRef, useCallback } from "react"
import { useTheme } from "next-themes"
import Map, { Marker, Source, Layer, Popup } from "react-map-gl/maplibre"
import type { MapRef, MapLayerMouseEvent } from "react-map-gl/maplibre"
import "maplibre-gl/dist/maplibre-gl.css"
import { PiMapPinSimple } from "react-icons/pi"
import { LuCircleParking } from "react-icons/lu"
import type { GeoJSON } from "geojson"
import { useLanguage } from "@/components/language-provider"
import { translations } from "@/lib/translations"

/**
 * Default map center coordinates (Paris city center)
 */
const PARIS_CENTER = {
  longitude: 2.3522,
  latitude: 48.8566,
}

/**
 * Default zoom level when map first loads
 */
const DEFAULT_ZOOM = 13

/**
 * Zoom level when user selects an address (more zoomed in for better visibility)
 */
const ADDRESS_ZOOM = 16

/**
 * Map style URLs for light and dark themes.
 * Uses free CartoDB basemaps compatible with MapLibre GL.
 */
const MAP_STYLES = {
  light: "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json",
  dark: "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json",
}

/**
 * Filters parking data based on enabled filter categories.
 * Excludes LOCATION and AUTOCAR parking types.
 * 
 * @param data - GeoJSON FeatureCollection containing parking data
 * @param filters - Array of enabled filter strings (e.g., ["car", "LIVRAISON"])
 * @returns Filtered GeoJSON FeatureCollection
 */
function filterParkingData(
  data: GeoJSON.FeatureCollection,
  filters: string[]
): GeoJSON.FeatureCollection {
  if (!data || !data.features) {
    return { type: "FeatureCollection", features: [] }
  }

  const hasCarFilter = filters.includes("car")
  const hasTwoRouesFilter = filters.includes("2 roues")
  const hasLivraisonFilter = filters.includes("LIVRAISON")
  const hasElectriqueFilter = filters.includes("ELECTRIQUE")
  const hasHandicapFilter = filters.includes("HANDICAP")
  const hasPayantMixteFilter = filters.includes("PAYANT MIXTE")

  // If no filters are enabled, show nothing
  if (!hasCarFilter && !hasTwoRouesFilter && !hasLivraisonFilter && !hasElectriqueFilter && !hasHandicapFilter && !hasPayantMixteFilter) {
    return { type: "FeatureCollection", features: [] }
  }

  const filteredFeatures = data.features.filter((feature) => {
    if (!feature.properties) {
      return false
    }

    const regpri = (feature.properties.regpri as string) || ""
    
    // Always exclude LOCATION and AUTOCAR parking types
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

  return {
    type: "FeatureCollection",
    features: filteredFeatures,
  }
}

/**
 * Properties structure for parking GeoJSON features
 */
interface ParkingFeatureProperties {
  placal?: number // Number of parking spaces
  plarel?: number // Alternative parking space count
  regpri?: string // Parking regulation type (e.g., "LIVRAISON", "ELECTRIQUE")
  [key: string]: unknown
}

/**
 * Statistics about parking spots displayed on the map
 */
export interface ParkingStatistics {
  total: number // Total parking spots in dataset
  selected: number // Parking spots matching current filters
  visible: number // Selected spots currently visible in viewport
  free: number // Free parking spots
  livraison: number // Delivery parking spots
  deuxRoues: number // Motorcycle parking spots
  electrique: number // Electric vehicle parking spots
  handicap: number // Handicap parking spots
  payantMixte: number // Paid mixed parking spots
}

/**
 * Map viewport bounds (north, south, east, west coordinates)
 */
interface MapBounds {
  north: number
  south: number
  east: number
  west: number
}

/**
 * Checks if a geographic point is within the specified map bounds.
 * 
 * @param longitude - Point longitude
 * @param latitude - Point latitude
 * @param bounds - Map viewport bounds (null means all points are visible)
 * @returns True if point is within bounds
 */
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

/**
 * Calculates parking statistics from GeoJSON features.
 * Counts total spots, filtered spots, visible spots, and spots by category.
 * 
 * @param allData - Complete parking dataset (for total counts)
 * @param filteredData - Filtered parking dataset (for selected counts)
 * @param bounds - Current map viewport bounds (for visible counts)
 * @returns ParkingStatistics object with all calculated counts
 */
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

  /**
   * Helper function to count parking slots in a feature.
   * Uses weight property (from simplified data) or placal/plarel (fallback for compatibility).
   */
  const countSlots = (props: ParkingFeatureProperties & { weight?: number }): number => {
    // Simplified data format uses 'weight' property
    if (typeof props?.weight === "number") {
      return props.weight
    }
    // Fallback to placal/plarel for compatibility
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

/**
 * Props for MapMapbox component
 */
interface MapMapboxProps {
  center?: { longitude: number; latitude: number } | null // Coordinates to center map on
  recenterKey?: number // Key to force map recentering (incremented when address selected)
  enabledFilters?: string[] // Array of enabled parking type filters
  onStatisticsChange?: (stats: ParkingStatistics) => void // Callback when statistics change
  showChargingStations?: boolean // Shows the electric vehicle charging stations layer
}

/**
 * Properties of an electric vehicle charging station (built by scripts/update-data.js
 * from the national IRVE dataset).
 */
interface ChargingStationProperties {
  pdc: number // Number of charge points
  kw: number // Maximum power, in kW
  nom?: string
  adresse?: string
  operateur?: string
  prises?: string // Connector types, comma separated
  acces?: string
  horaires?: string
  gratuit?: boolean
}

/** Charging stations at or above this power (kW) are shown as fast charging. */
export const FAST_CHARGING_KW = 50

const CHARGING_LAYER_ID = "charging-stations-layer"

/**
 * Properties structure for parking structure GeoJSON features (underground/covered parking)
 */
interface ParkingStructureProperties {
  nom?: string // Structure name
  nb_places?: number // Total number of parking spaces
  adress_geo_entrees?: string[] // Entry addresses
  [key: string]: unknown
}

/**
 * Main map component that displays parking data as a heatmap.
 * Supports filtering by parking type, address search, and theme switching.
 * 
 * @param center - Optional coordinates to center the map on
 * @param recenterKey - Key to force map recentering (incremented when address is selected)
 * @param enabledFilters - Array of enabled parking type filters
 * @param onStatisticsChange - Callback when parking statistics change
 */
export function MapMapbox({ center, recenterKey, enabledFilters = ["car", "LIVRAISON"], onStatisticsChange, showChargingStations = false }: MapMapboxProps) {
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
  const [chargingStations, setChargingStations] = useState<GeoJSON.FeatureCollection | null>(null)
  const [selectedStation, setSelectedStation] = useState<{ longitude: number; latitude: number; props: ChargingStationProperties } | null>(null)
  const [cursor, setCursor] = useState<string | undefined>(undefined)
  const mapRef = useRef<MapRef>(null)

  // Determine the actual theme (handles system theme preference)
  const currentTheme = resolvedTheme || theme || "dark"
  const mapStyle = currentTheme === "dark" ? MAP_STYLES.dark : MAP_STYLES.light

  /**
   * Applies parking filters when enabledFilters or allParkingData changes.
   * Updates the displayed parking data based on active filters.
   */
  useEffect(() => {
    if (allParkingData) {
      const filteredData = filterParkingData(allParkingData, enabledFilters)
      setParkingData(filteredData)
    }
  }, [enabledFilters, allParkingData])

  /**
   * Updates map bounds when the map is moved or zoomed.
   * Used to calculate visible parking spots for statistics.
   */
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

  /**
   * Calculates and updates parking statistics when data or map bounds change.
   * Notifies parent component via onStatisticsChange callback.
   */
  useEffect(() => {
    if (onStatisticsChange) {
      const stats = calculateStatistics(allParkingData, parkingData, mapBounds)
      onStatisticsChange(stats)
    }
  }, [allParkingData, parkingData, mapBounds, onStatisticsChange])

  /**
   * Fetches parking data from static file on component mount.
   * Data is generated at build time and served as a static asset.
   * Uses localStorage caching to improve performance on subsequent loads.
   * The data is simplified (only coordinates + essential properties),
   * which dramatically reduces file size from 61MB to ~5-10MB.
   */
  useEffect(() => {
    const CACHE_KEY = "parking-data-cache"
    const CACHE_VERSION = "2.5" // Increment to invalidate cache (fixed validation for simplified data)

    const fetchParkingData = async () => {
      try {
        // Check for cached data first to improve load performance
        const cachedDataStr = localStorage.getItem(CACHE_KEY)
        if (cachedDataStr) {
          try {
            const cached = JSON.parse(cachedDataStr)
            // Check cache version to ensure compatibility
            if (cached.version === CACHE_VERSION && cached.data) {
              setAllParkingData(cached.data)
              // Apply initial filter
              const filteredCached = filterParkingData(cached.data, enabledFilters)
              setParkingData(filteredCached)
              setLoadingParking(false)
              return // Use cached data, skip fetching
            }
          } catch {
            // Invalid cache, continue to fetch fresh data
          }
        }

        setLoadingParking(true)

        // Fetch simplified data from static file (generated at build time)
        // This is more efficient and works reliably on Cloudflare Pages Edge Runtime
        const response = await fetch(`/data/parking-simplified.json`)
        if (!response.ok) {
          throw new Error(`Failed to fetch parking data: ${response.status}`)
        }

        const geoJsonData = await response.json() as GeoJSON.FeatureCollection
        
        // Data is already simplified by the API, just validate it
        const validatedFeatures = (geoJsonData.features || []).filter((feature: GeoJSON.Feature) => {
          // Validate coordinates
          if (!feature.geometry || feature.geometry.type !== "Point") {
            return false
          }
          const coords = feature.geometry.coordinates
          if (!coords || coords.length < 2) {
            return false
          }
          const [lon, lat] = coords as [number, number]
          if (typeof lon !== "number" || typeof lat !== "number" || isNaN(lon) || isNaN(lat)) {
            return false
          }
          // Ensure feature has required properties
          if (!feature.properties) {
            return false
          }
          const props = feature.properties as ParkingFeatureProperties & { weight?: number }
          // API should provide 'weight', but accept placal/plarel as fallback for compatibility
          const hasWeight = typeof props.weight === "number"
          const hasPlacalOrPlarel = typeof props.placal === "number" || typeof props.plarel === "number"
          // Features need either weight (from API transformation) or placal/plarel (from simplified files)
          if (!hasWeight && !hasPlacalOrPlarel) {
            return false
          }
          // regpri is used for filtering but may be missing in simplified files if empty
          // filterParkingData handles missing regpri with || "", so it's optional here
          return true
        })

        const finalData: GeoJSON.FeatureCollection = {
          type: "FeatureCollection",
          features: validatedFeatures,
        }

        // Set all data at once (no intermediate updates to prevent flickering)
        setAllParkingData(finalData)
        // Apply filter to final data
        const filteredFinal = filterParkingData(finalData, enabledFilters)
        setParkingData(filteredFinal)

        // Cache the processed data for faster subsequent loads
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
          // Silently fail if localStorage is unavailable (e.g., private browsing)
          // The app will still work, just without caching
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

  /**
   * Fetches parking structures (underground/covered parking) data from static file.
   * Data is generated at build time and served as a static asset.
   * Loads on component mount and displays as markers on the map.
   */
  useEffect(() => {
    const fetchParkingStructures = async () => {
      try {
        // Fetch from static file (generated at build time)
        // This is more efficient and works reliably on Cloudflare Pages Edge Runtime
        const response = await fetch(`/data/parking-structures.json`)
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

  /**
   * Fetches the charging stations the first time the layer is turned on.
   */
  useEffect(() => {
    if (!showChargingStations || chargingStations) return
    fetch(`/data/charging-stations.json`)
      .then((response) => {
        if (!response.ok) throw new Error(`Failed to fetch charging stations: ${response.status}`)
        return response.json() as Promise<GeoJSON.FeatureCollection>
      })
      .then(setChargingStations)
      .catch((error) => {
        console.error("Error fetching charging stations:", error)
        setChargingStations({ type: "FeatureCollection", features: [] })
      })
  }, [showChargingStations, chargingStations])

  /** Closes the station popup when the layer is turned off. */
  useEffect(() => {
    if (!showChargingStations) setSelectedStation(null)
  }, [showChargingStations])

  /** Opens the popup of the charging station that was clicked. */
  const handleMapClick = useCallback((event: MapLayerMouseEvent) => {
    const feature = event.features?.find((f) => f.layer.id === CHARGING_LAYER_ID)
    if (!feature || feature.geometry.type !== "Point") {
      setSelectedStation(null)
      return
    }
    const [longitude, latitude] = feature.geometry.coordinates as [number, number]
    setSelectedStation({ longitude, latitude, props: feature.properties as ChargingStationProperties })
  }, [])

  /**
   * Sets mounted state asynchronously to avoid cascading renders.
   * Ensures component is ready before rendering map.
   */
  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true)
    }, 0)
    return () => clearTimeout(timer)
  }, [])

  /**
   * Updates map style when theme changes (light/dark mode).
   * Only updates if map is mounted and ref is available.
   */
  useEffect(() => {
    if (mapRef.current && mounted) {
      mapRef.current.getMap().setStyle(mapStyle)
    }
  }, [mapStyle, mounted])

  /**
   * Centers map on selected address when center prop changes.
   * Uses flyTo animation for smooth transition.
   * Updates bounds after animation completes for accurate statistics.
   */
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

  // Show loading state until component is mounted
  if (!mounted) {
    return (
      <div className="flex-1 bg-muted flex items-center justify-center">
        <div className="text-muted-foreground">{t.map.loading}</div>
      </div>
    )
  }

  return (
    <div className="flex-1 relative">
      <Map
        ref={mapRef}
        initialViewState={{
          ...PARIS_CENTER,
          zoom: DEFAULT_ZOOM,
        }}
        style={{ width: "100%", height: "100%" }}
        mapStyle={mapStyle}
        scrollZoom={true}
        onMoveEnd={handleMapMoveEnd}
        interactiveLayerIds={showChargingStations ? [CHARGING_LAYER_ID] : []}
        onClick={handleMapClick}
        onMouseEnter={() => setCursor("pointer")}
        onMouseLeave={() => setCursor(undefined)}
        cursor={cursor}
        onLoad={() => {
          // Initialize bounds on load
          handleMapMoveEnd()
        }}
      >
        {/* Parking heatmap layer - visualizes parking density */}
        {parkingData && parkingData.features && parkingData.features.length > 0 && (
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
        )}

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

        {/* Electric vehicle charging stations (optional layer) */}
        {showChargingStations && chargingStations && (
          <Source id="charging-stations" type="geojson" data={chargingStations}>
            <Layer
              id={CHARGING_LAYER_ID}
              type="circle"
              paint={{
                "circle-color": [
                  "case",
                  [">=", ["get", "kw"], FAST_CHARGING_KW],
                  "#7c3aed",
                  "#16a34a",
                ],
                "circle-radius": [
                  "interpolate",
                  ["linear"],
                  ["zoom"],
                  10,
                  2.5,
                  13,
                  4.5,
                  16,
                  8,
                ],
                "circle-stroke-color": "#ffffff",
                "circle-stroke-width": ["interpolate", ["linear"], ["zoom"], 10, 0.5, 14, 1.5],
              }}
            />
          </Source>
        )}

        {selectedStation && (
          <Popup
            longitude={selectedStation.longitude}
            latitude={selectedStation.latitude}
            anchor="bottom"
            offset={10}
            onClose={() => setSelectedStation(null)}
            closeOnClick={false}
            maxWidth="280px"
            className="charging-popup"
          >
            <div className="space-y-1 text-xs text-foreground">
              <div className="font-semibold pr-4">{selectedStation.props.nom || t.map.chargingStations.title}</div>
              {selectedStation.props.adresse && (
                <div className="text-muted-foreground">{selectedStation.props.adresse}</div>
              )}
              <div className="text-muted-foreground">
                <div>
                  <span className="font-medium">{t.map.chargingStations.points}:</span> {selectedStation.props.pdc}
                  {selectedStation.props.kw > 0 && <> · <span className="font-medium">{t.map.chargingStations.power}:</span> {selectedStation.props.kw.toLocaleString()} kW</>}
                </div>
                {selectedStation.props.prises && (
                  <div><span className="font-medium">{t.map.chargingStations.connectors}:</span> {selectedStation.props.prises}</div>
                )}
                {selectedStation.props.operateur && (
                  <div><span className="font-medium">{t.map.chargingStations.operator}:</span> {selectedStation.props.operateur}</div>
                )}
                {selectedStation.props.acces && (
                  <div><span className="font-medium">{t.map.chargingStations.access}:</span> {selectedStation.props.acces}</div>
                )}
                {selectedStation.props.horaires && (
                  <div><span className="font-medium">{t.map.chargingStations.hours}:</span> {selectedStation.props.horaires}</div>
                )}
                {selectedStation.props.gratuit && <div className="font-medium">{t.map.chargingStations.free}</div>}
              </div>
            </div>
          </Popup>
        )}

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

