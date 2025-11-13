"use client"

import dynamic from "next/dynamic"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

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
              <p className="text-sm text-muted-foreground">
                Sidebar content will go here. You can add filters, search, or other controls.
              </p>
            </div>
          </CardContent>
        </Card>
      </aside>

      {/* Map */}
      <DynamicMap />
    </div>
  )
}

