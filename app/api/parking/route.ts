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
    // In Cloudflare Pages Edge Runtime, self-referencing fetches can fail
    // Use the actual domain from environment or construct from request headers
    const url = new URL(request.url)
    
    // Try to get the actual domain from environment variable first
    // This avoids self-referencing fetch issues in Edge Runtime
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 
                    process.env.CF_PAGES_URL || 
                    url.origin
    
    // Construct the data URL - static files are served from root in Cloudflare Pages
    const dataUrl = `${baseUrl}/data/stationnement-voie-publique-emplacements.geojson`
    
    // Use a fresh fetch with proper headers
    // Note: In Edge Runtime, we need to avoid self-referencing, so we use the full URL
    const response = await fetch(dataUrl, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'Cloudflare-Pages-Edge-Runtime',
      },
      // Use reload to bypass cache issues
      cache: 'reload',
    })
    
    if (!response.ok) {
      const status = response.status
      const statusText = response.statusText
      let errorText = 'Unknown error'
      try {
        errorText = await response.text()
      } catch {
        // Ignore text read errors
      }
      throw new Error(`Failed to fetch parking data: ${status} ${statusText}. URL: ${dataUrl}. Response: ${errorText.substring(0, 200)}`)
    }
    
    const data = await response.json() as GeoJSON.FeatureCollection
    if (!data || typeof data !== 'object') {
      throw new Error('Invalid JSON response from parking data endpoint')
    }
    
    cachedData = data.type === "FeatureCollection" ? data : { type: "FeatureCollection", features: [] }
    return cachedData
  } catch (error) {
    console.error("Error loading parking data:", error)
    // Log the full error for debugging
    if (error instanceof Error) {
      console.error("Error message:", error.message)
      console.error("Error stack:", error.stack)
    }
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

