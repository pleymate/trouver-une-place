import { NextResponse } from "next/server"
import type { GeoJSON } from "geojson"
// Import data at build time - this is more efficient and works in Edge Runtime
import parkingDataRaw from "@/lib/data/stationnement-voie-publique-emplacements.geojson"

// Edge Runtime is required for Cloudflare Pages
export const runtime = 'edge'

/**
 * Parking data loaded at build time.
 * This avoids runtime fetch issues in Edge Runtime and improves performance.
 */
const parkingData: GeoJSON.FeatureCollection = parkingDataRaw as GeoJSON.FeatureCollection

/**
 * Simplifies GeoJSON features to only include essential data:
 * - Coordinates (lon, lat)
 * - placal or plarel (parking count)
 * - regpri (parking type for filtering)
 * 
 * This dramatically reduces file size by removing all unnecessary properties.
 * 
 * @param data - Full GeoJSON FeatureCollection
 * @returns Simplified GeoJSON FeatureCollection
 */
function simplifyParkingData(data: GeoJSON.FeatureCollection): GeoJSON.FeatureCollection {
  if (!data || !data.features) {
    return { type: "FeatureCollection", features: [] }
  }

  const simplifiedFeatures = data.features
    .filter((feature) => {
      // Only include Point geometries
      if (!feature.geometry || feature.geometry.type !== "Point") {
        return false
      }
      const coords = feature.geometry.coordinates
      if (!coords || coords.length < 2) {
        return false
      }
      // Validate coordinates
      const [lon, lat] = coords as [number, number]
      if (typeof lon !== "number" || typeof lat !== "number" || isNaN(lon) || isNaN(lat)) {
        return false
      }
      return true
    })
    .map((feature) => {
      const props = (feature.properties || {}) as Record<string, unknown>
      // TypeScript type narrowing: we know it's a Point from the filter above
      if (feature.geometry.type !== "Point") {
        throw new Error("Expected Point geometry")
      }
      const coords = feature.geometry.coordinates as [number, number]
      
      // Extract only essential properties (handle missing or null properties)
      const placal = typeof props.placal === "number" ? props.placal : undefined
      const plarel = typeof props.plarel === "number" ? props.plarel : undefined
      const regpri = typeof props.regpri === "string" ? props.regpri : ""
      
      // Calculate weight (parking count) - default to 1 if both are missing
      const weight = Math.max(placal || plarel || 1, 1)

      return {
        type: "Feature" as const,
        geometry: {
          type: "Point" as const,
          coordinates: coords,
        },
        properties: {
          weight,
          regpri,
        },
      }
    })

  return {
    type: "FeatureCollection",
    features: simplifiedFeatures,
  }
}

/**
 * API route handler for fetching parking data.
 * Returns simplified GeoJSON with only coordinates and essential properties.
 * This reduces the 61MB file to approximately 5-10MB by removing unnecessary data.
 * 
 * @returns NextResponse with simplified parking data or error
 */
export async function GET() {
  try {
    // Data is already loaded at build time, no fetch needed
    if (!parkingData || !parkingData.features || parkingData.features.length === 0) {
      console.error("Parking data is empty or invalid")
      return NextResponse.json(
        { type: "FeatureCollection", features: [] },
        {
          headers: {
            "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
          },
        }
      )
    }
    
    // Simplify the data to only include essential properties
    const simplifiedData = simplifyParkingData(parkingData)

    return NextResponse.json(simplifiedData, {
      headers: {
        // Cache for 1 hour, allow stale content for 24 hours
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    })
  } catch (error) {
    console.error("Error fetching parking data:", error)
    // Log more details for debugging
    const errorMessage = error instanceof Error ? error.message : "Failed to fetch parking data"
    const errorStack = error instanceof Error ? error.stack : undefined
    console.error("Error details:", { errorMessage, errorStack })
    
    // Return error details in development, generic message in production
    return NextResponse.json(
      { 
        error: errorMessage,
        // Include stack trace in development only
        ...(process.env.NODE_ENV === 'development' && errorStack ? { stack: errorStack } : {})
      },
      { status: 500 }
    )
  }
}

