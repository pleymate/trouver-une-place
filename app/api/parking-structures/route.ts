import { NextResponse } from "next/server"
import type { GeoJSON } from "geojson"
// Import data at build time - this is more efficient and works in Edge Runtime
import parkingStructuresDataRaw from "@/lib/data/stationnement-en-ouvrage.geojson"

// Edge Runtime is required for Cloudflare Pages
export const runtime = 'edge'

/**
 * Parking structures data loaded at build time.
 * This avoids runtime fetch issues in Edge Runtime and improves performance.
 */
const parkingStructuresData: GeoJSON.FeatureCollection = parkingStructuresDataRaw as GeoJSON.FeatureCollection

/**
 * API route handler for fetching parking structures data.
 * Returns GeoJSON FeatureCollection with all underground/covered parking structures.
 * 
 * @returns NextResponse with parking structures data or error
 */
export async function GET() {
  try {
    // Data is already loaded at build time, no fetch needed
    if (!parkingStructuresData || !parkingStructuresData.features || parkingStructuresData.features.length === 0) {
      console.error("Parking structures data is empty or invalid")
      return NextResponse.json(
        { type: "FeatureCollection", features: [] },
        {
          headers: {
            "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
          },
        }
      )
    }

    return NextResponse.json(parkingStructuresData, {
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

