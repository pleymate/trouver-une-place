"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AddressSearch } from "@/components/address-search"

// Dynamically import the map component with SSR disabled
const DynamicMap = dynamic(
  () => import("./map-mapbox").then((mod) => mod.MapMapbox),
  {
    ssr: false,
    loading: () => (
      <div className="flex-1 bg-muted flex items-center justify-center">
        <div className="text-muted-foreground">Loading map...</div>
      </div>
    ),
  }
)

export function MapContainerComponent() {
  const [center, setCenter] = useState<{ longitude: number; latitude: number } | null>(null)
  const [recenterKey, setRecenterKey] = useState(0)

  const handleAddressSelect = (coordinates: { longitude: number; latitude: number } | null) => {
    setCenter(coordinates)
    // Increment key to force update even if coordinates are the same
    if (coordinates) {
      setRecenterKey((prev) => prev + 1)
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-6 h-[calc(100vh-5rem)] flex relative">
      {/* Left Sidebar */}
      <aside className="w-80 bg-card border-r border-border overflow-y-auto">
        <Card className="border-0 shadow-none h-full rounded-none">
          <CardHeader>
            <CardTitle>Paris Parking</CardTitle>
            <CardDescription>
              Find available parking spots in Paris
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <AddressSearch onAddressSelect={handleAddressSelect} />
            </div>
          </CardContent>
        </Card>
      </aside>

      {/* Map */}
      <DynamicMap center={center} recenterKey={recenterKey} />
    </div>
  )
}

