"use client"

import { useEffect, useState, useRef } from "react"
import { useTheme } from "next-themes"
import Map, { Marker } from "react-map-gl/mapbox"
import type { MapRef } from "react-map-gl/mapbox"
import { PiMapPinSimple } from "react-icons/pi"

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

interface MapMapboxProps {
  center?: { longitude: number; latitude: number } | null
  recenterKey?: number
}

export function MapMapbox({ center, recenterKey }: MapMapboxProps) {
  const { theme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const mapRef = useRef<MapRef>(null)

  // Determine the actual theme (handles system theme)
  const currentTheme = resolvedTheme || theme || "dark"
  const mapStyle = currentTheme === "dark" ? MAPBOX_STYLES.dark : MAPBOX_STYLES.light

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
  }, [center?.longitude, center?.latitude, recenterKey, mounted])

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
    </div>
  )
}

