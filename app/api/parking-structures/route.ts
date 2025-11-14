import { NextResponse } from "next/server"
import { readFile } from "fs/promises"
import { join } from "path"
import type { GeoJSON } from "geojson"

/**
 * Path to the parking structures (underground/covered parking) GeoJSON file
 */
const PARKING_STRUCTURES_DATA_PATH = join(process.cwd(), "data", "stationnement-en-ouvrage.geojson")

/**
 * In-memory cache for parsed GeoJSON data to avoid re-reading the file on every request
 */
let cachedData: GeoJSON.FeatureCollection | null = null

/**
 * Promise for ongoing file load operation (prevents concurrent loads)
 */
let cacheLoadPromise: Promise<GeoJSON.FeatureCollection> | null = null

/**
 * Loads parking structures data from GeoJSON file with caching.
 * Uses in-memory cache and promise deduplication to optimize performance.
 * 
 * @returns Promise resolving to GeoJSON FeatureCollection
 */
async function loadParkingStructuresData(): Promise<GeoJSON.FeatureCollection> {
  // If already cached, return it immediately
  if (cachedData !== null) {
    return cachedData
  }

  // If already loading, wait for that promise to avoid duplicate file reads
  if (cacheLoadPromise !== null) {
    return cacheLoadPromise
  }

  // Start loading the file
  cacheLoadPromise = (async () => {
    try {
      const fileContent = await readFile(PARKING_STRUCTURES_DATA_PATH, "utf-8")
      const data = JSON.parse(fileContent) as GeoJSON.FeatureCollection
      cachedData = data.type === "FeatureCollection" ? data : { type: "FeatureCollection", features: [] }
      return cachedData
    } catch (error) {
      console.error("Error loading parking structures data file:", error)
      // Return empty collection on error to prevent app crash
      cachedData = { type: "FeatureCollection", features: [] }
      return cachedData
    } finally {
      cacheLoadPromise = null
    }
  })()

  return cacheLoadPromise
}

/**
 * API route handler for fetching parking structures data.
 * Returns GeoJSON FeatureCollection with all underground/covered parking structures.
 * 
 * @returns NextResponse with parking structures data or error
 */
export async function GET() {
  try {
    const geoJsonData = await loadParkingStructuresData()

    return NextResponse.json(geoJsonData, {
      headers: {
        // Cache for 1 hour, allow stale content for 24 hours
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    })
  } catch (error) {
    console.error("Error fetching parking structures data:", error)
    return NextResponse.json(
      { error: "Failed to fetch parking structures data" },
      { status: 500 }
    )
  }
}

