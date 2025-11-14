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
    // Get base URL from request headers (more reliable in Edge Runtime)
    const url = new URL(request.url)
    const host = request.headers.get('host') || url.host
    const protocol = url.protocol || (request.headers.get('x-forwarded-proto') === 'https' ? 'https:' : 'http:')
    const baseUrl = `${protocol}//${host}`
    
    // Fetch from public directory (works in Edge Runtime)
    // Use absolute URL to avoid self-referencing issues
    const dataUrl = `${baseUrl}/data/stationnement-en-ouvrage.geojson`
    const response = await fetch(dataUrl, {
      // Add cache control to prevent issues
      cache: 'no-store',
    })
    
    if (!response.ok) {
      throw new Error(`Failed to fetch parking structures data: ${response.status} ${response.statusText}`)
    }
    
    const data = await response.json() as GeoJSON.FeatureCollection
    cachedData = data.type === "FeatureCollection" ? data : { type: "FeatureCollection", features: [] }
    return cachedData
  } catch (error) {
    console.error("Error loading parking structures data:", error)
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
    // Return error details in development, generic message in production
    const errorMessage = error instanceof Error ? error.message : "Failed to fetch parking structures data"
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    )
  }
}

