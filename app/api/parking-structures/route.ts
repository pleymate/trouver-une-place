import { NextResponse } from "next/server"
import type { GeoJSON } from "geojson"

// Edge Runtime is required for Cloudflare Pages
export const runtime = 'edge'

/**
 * In-memory cache for parsed GeoJSON data
 */
let cachedData: GeoJSON.FeatureCollection | null = null

/**
 * Loads parking structures data from public directory using fetch (Edge Runtime compatible).
 * Data is fetched from the public directory and cached in memory.
 * 
 * @param request - The incoming request object to get the base URL
 * @returns Promise resolving to GeoJSON FeatureCollection
 */
async function loadParkingStructuresData(request: Request): Promise<GeoJSON.FeatureCollection> {
  // Return cached data if available
  if (cachedData !== null) {
    return cachedData
  }

  try {
    // Construct URL for static file - use origin from request
    const url = new URL(request.url)
    const origin = url.origin
    
    // Fetch from public directory using the origin
    // In Cloudflare Pages, static files are served from the root
    const dataUrl = `${origin}/data/stationnement-en-ouvrage.geojson`
    
    // Try fetching with different cache strategies
    let response: Response | null = null
    let lastError: Error | null = null
    
    // First try with default cache
    try {
      response = await fetch(dataUrl, {
        cache: 'default',
        headers: {
          'Accept': 'application/json',
        },
      })
    } catch (err) {
      lastError = err instanceof Error ? err : new Error(String(err))
      // Try with no-cache as fallback
      try {
        response = await fetch(dataUrl, {
          cache: 'no-store',
          headers: {
            'Accept': 'application/json',
          },
        })
      } catch (fallbackErr) {
        throw lastError // Throw original error
      }
    }
    
    if (!response || !response.ok) {
      const status = response?.status || 'unknown'
      const statusText = response?.statusText || 'unknown'
      const errorText = response ? await response.text().catch(() => 'Unknown error') : 'No response'
      throw new Error(`Failed to fetch parking structures data: ${status} ${statusText}. Response: ${errorText.substring(0, 200)}`)
    }
    
    const data = await response.json() as GeoJSON.FeatureCollection
    cachedData = data.type === "FeatureCollection" ? data : { type: "FeatureCollection", features: [] }
    return cachedData
  } catch (error) {
    console.error("Error loading parking structures data:", error)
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
 * API route handler for fetching parking structures data.
 * Returns GeoJSON FeatureCollection with all underground/covered parking structures.
 * 
 * @returns NextResponse with parking structures data or error
 */
export async function GET(request: Request) {
  try {
    const geoJsonData = await loadParkingStructuresData(request)
    
    // Check if we got empty data (which indicates a fetch error)
    if (!geoJsonData.features || geoJsonData.features.length === 0) {
      console.error("Parking structures data is empty - fetch may have failed")
      // Still return the empty collection rather than erroring
      // This allows the app to continue functioning
    }

    return NextResponse.json(geoJsonData, {
      headers: {
        // Cache for 1 hour, allow stale content for 24 hours
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    })
  } catch (error) {
    console.error("Error fetching parking structures data:", error)
    // Log more details for debugging
    const errorMessage = error instanceof Error ? error.message : "Failed to fetch parking structures data"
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

