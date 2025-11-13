"use client"

import { useEffect, useState, useRef } from "react"
import { useTheme } from "next-themes"
import Map, { Marker, Source, Layer } from "react-map-gl/mapbox"
import type { MapRef } from "react-map-gl/mapbox"
import { PiMapPinSimple } from "react-icons/pi"
import type { GeoJSON } from "geojson"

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

// Parking data types
interface ParkingRecord {
  geo_point_2d: {
    lon: number
    lat: number
  }
  placal: number
  plarel: number
  [key: string]: unknown
}

interface MapMapboxProps {
  center?: { longitude: number; latitude: number } | null
  recenterKey?: number
}

export function MapMapbox({ center, recenterKey }: MapMapboxProps) {
  const { theme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [parkingData, setParkingData] = useState<GeoJSON.FeatureCollection | null>(null)
  const [loadingParking, setLoadingParking] = useState(false)
  const [loadingProgress, setLoadingProgress] = useState({ loaded: 0, total: 0 })
  const mapRef = useRef<MapRef>(null)

  // Determine the actual theme (handles system theme)
  const currentTheme = resolvedTheme || theme || "dark"
  const mapStyle = currentTheme === "dark" ? MAPBOX_STYLES.dark : MAPBOX_STYLES.light

  // Fetch parking data from Paris Open Data API with progressive loading
  useEffect(() => {
    const fetchParkingData = async () => {
      try {
        setLoadingParking(true)
        setLoadingProgress({ loaded: 0, total: 0 })
        const allFeatures: GeoJSON.Feature[] = []

        // First, get total count
        const firstResponse = await fetch(`/api/parking?limit=100&offset=0`)
        if (!firstResponse.ok) {
          throw new Error(`Failed to fetch parking data: ${firstResponse.status}`)
        }

        const firstData = await firstResponse.json()
        const totalCount = firstData.total_count || 0
        const maxAccessibleRecords = 10000 // API limit: offset + limit <= 10000
        const accessibleTotalCount = Math.min(totalCount, maxAccessibleRecords)
        setLoadingProgress({ loaded: 0, total: accessibleTotalCount })

        // Process first page
        const processRecords = (records: ParkingRecord[]) => {
          return records
            .filter((record) => {
              return (
                record.geo_point_2d &&
                record.geo_point_2d.lon &&
                record.geo_point_2d.lat &&
                (record.placal || record.plarel)
              )
            })
            .map((record) => {
              const weight = record.placal || record.plarel || 1
              return {
                type: "Feature" as const,
                geometry: {
                  type: "Point" as const,
                  coordinates: [record.geo_point_2d.lon, record.geo_point_2d.lat],
                },
                properties: {
                  weight: Math.max(weight, 1),
                },
              }
            })
        }

        // Add first page data
        const firstFeatures = processRecords(firstData.results)
        allFeatures.push(...firstFeatures)
        setParkingData({
          type: "FeatureCollection",
          features: [...allFeatures],
        })
        setLoadingProgress({ loaded: firstData.results.length, total: accessibleTotalCount })

        // Fetch remaining pages in batches
        // API constraint: offset + limit <= 10000
        // So maximum accessible records = 10,000
        const perPageLimit = 100
        const batchSize = 5 // Fetch 5 pages at a time
        let totalLoaded = firstData.results.length
        let consecutiveErrors = 0
        let currentPage = 1
        const maxConsecutiveErrors = 3 // Stop after 3 consecutive errors
        const maxPages = Math.ceil(accessibleTotalCount / perPageLimit)

        // Fetch pages until we hit errors, run out of data, or reach API limit
        while (consecutiveErrors < maxConsecutiveErrors && currentPage < maxPages) {
          const batchPromises: Promise<boolean>[] = [] // Return true if successful, false if error

          for (let i = 0; i < batchSize && currentPage < maxPages; i++) {
            const offset = currentPage * perPageLimit

            // Check API constraint: offset + limit <= 10000
            if (offset + perPageLimit > 10000) {
              // Can't fetch beyond API limit
              break
            }

            const pagePromise = fetch(`/api/parking?limit=${perPageLimit}&offset=${offset}`)
              .then(async (response) => {
                if (response.ok) {
                  const pageData = await response.json()
                  
                  // If we get an empty result, we've reached the end
                  if (!pageData.results || pageData.results.length === 0) {
                    return false
                  }

                  const pageFeatures = processRecords(pageData.results)
                  allFeatures.push(...pageFeatures)
                  totalLoaded += pageData.results.length

                  // Update map every batch
                  setParkingData({
                    type: "FeatureCollection",
                    features: [...allFeatures],
                  })
                  // Update progress based on actual loaded vs accessible total
                  setLoadingProgress({
                    loaded: totalLoaded,
                    total: accessibleTotalCount,
                  })
                  return true
                } else {
                  // 400 or other error means we've hit the end
                  return false
                }
              })
              .catch(() => {
                return false
              })

            batchPromises.push(pagePromise)
            currentPage++
          }

          const results = await Promise.all(batchPromises)
          const successCount = results.filter((r) => r === true).length

          if (successCount === 0) {
            // All requests in this batch failed
            consecutiveErrors++
          } else {
            // Reset error counter if we got at least one success
            consecutiveErrors = 0
          }

          // If we got no results, we're done
          if (successCount === 0) {
            break
          }

          // Small delay between batches to avoid overwhelming the API
          await new Promise((resolve) => setTimeout(resolve, 100))
        }

        // Final update - use actual loaded count
        setParkingData({
          type: "FeatureCollection",
          features: allFeatures,
        })
        // Update progress to show we've loaded all accessible data
        setLoadingProgress({ 
          loaded: totalLoaded, 
          total: accessibleTotalCount 
        })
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
    }
  }, [center, recenterKey, mounted])

  // Get Mapbox token from environment variable
  const mapboxToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || ""

  if (!mounted) {
    return (
      <div className="flex-1 bg-muted flex items-center justify-center">
        <div className="text-muted-foreground">Loading map...</div>
      </div>
    )
  }

  if (!mapboxToken) {
    return (
      <div className="flex-1 bg-muted flex items-center justify-center">
        <div className="text-center p-4">
          <p className="text-muted-foreground mb-2">Mapbox token required</p>
          <p className="text-sm text-muted-foreground">
            Please add NEXT_PUBLIC_MAPBOX_TOKEN to your environment variables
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
      >
        {/* Parking heatmap layer */}
        {parkingData && (
          <Source id="parking-heatmap" type="geojson" data={parkingData}>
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
            <div className="text-sm">
              <div className="font-medium text-foreground">Loading parking data...</div>
              {loadingProgress.total > 0 && (
                <div className="text-xs text-muted-foreground mt-1">
                  {Math.round((loadingProgress.loaded / loadingProgress.total) * 100)}% loaded
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

