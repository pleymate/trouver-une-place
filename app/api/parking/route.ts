import { NextResponse } from "next/server"
import type { GeoJSON } from "geojson"

// Edge Runtime is required for Cloudflare Pages
export const runtime = 'edge'

/**
 * In-memory cache for parsed GeoJSON data
 */
let cachedData: GeoJSON.FeatureCollection | null = null

/**
 * Loads parking data from public directory using fetch (Edge Runtime compatible).
 * Data is fetched from the public directory and cached in memory.
 * 
 * @param request - The incoming request object to get the base URL
 * @returns Promise resolving to GeoJSON FeatureCollection
 */
async function loadParkingData(request: Request): Promise<GeoJSON.FeatureCollection> {
  // Return cached data if available
  if (cachedData !== null) {
    return cachedData
  }

  try {
    // Get base URL from request headers (more reliable in Edge Runtime)
    const url = new URL(request.url)
    const host = request.headers.get('host') || url.host
    const protocol = url.protocol || (request.headers.get('x-forwarded-proto') === 'https' ? 'https:' : 'http:')
    const baseUrl = `${protocol}//${host}`
    
    // Fetch from public directory (works in Edge Runtime)
    // Use absolute URL to avoid self-referencing issues
    const dataUrl = `${baseUrl}/data/stationnement-voie-publique-emplacements.geojson`
    const response = await fetch(dataUrl, {
      // Add cache control to prevent issues
      cache: 'no-store',
    })
    
    if (!response.ok) {
      throw new Error(`Failed to fetch parking data: ${response.status} ${response.statusText}`)
    }
    
    const data = await response.json() as GeoJSON.FeatureCollection
    cachedData = data.type === "FeatureCollection" ? data : { type: "FeatureCollection", features: [] }
    return cachedData
  } catch (error) {
    console.error("Error loading parking data:", error)
    // Return empty collection on error to prevent app crash
    cachedData = { type: "FeatureCollection", features: [] }
    return cachedData
  }
}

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
export async function GET(request: Request) {
  try {
    const geoJsonData = await loadParkingData(request)
    
    // Check if we got empty data (which indicates a fetch error)
    if (!geoJsonData.features || geoJsonData.features.length === 0) {
      console.error("Parking data is empty - fetch may have failed")
      // Still return the empty collection rather than erroring
      // This allows the app to continue functioning
    }
    
    // Simplify the data to only include essential properties
    const simplifiedData = simplifyParkingData(geoJsonData)

    return NextResponse.json(simplifiedData, {
      headers: {
        // Cache for 1 hour, allow stale content for 24 hours
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    })
  } catch (error) {
    console.error("Error fetching parking data:", error)
    // Return error details in development, generic message in production
    const errorMessage = error instanceof Error ? error.message : "Failed to fetch parking data"
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    )
  }
}

