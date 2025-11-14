import { NextResponse } from "next/server"
import { readFile } from "fs/promises"
import { join } from "path"
import type { GeoJSON } from "geojson"

const PARKING_STRUCTURES_DATA_PATH = join(process.cwd(), "data", "stationnement-en-ouvrage.geojson")

// Cache the parsed GeoJSON data in memory
let cachedData: GeoJSON.FeatureCollection | null = null
let cacheLoadPromise: Promise<GeoJSON.FeatureCollection> | null = null

async function loadParkingStructuresData(): Promise<GeoJSON.FeatureCollection> {
  // If already cached, return it
  if (cachedData !== null) {
    return cachedData
  }

  // If already loading, wait for that promise
  if (cacheLoadPromise !== null) {
    return cacheLoadPromise
  }

  // Start loading
  cacheLoadPromise = (async () => {
    try {
      const fileContent = await readFile(PARKING_STRUCTURES_DATA_PATH, "utf-8")
      const data = JSON.parse(fileContent) as GeoJSON.FeatureCollection
      cachedData = data.type === "FeatureCollection" ? data : { type: "FeatureCollection", features: [] }
      return cachedData
    } catch (error) {
      console.error("Error loading parking structures data file:", error)
      cachedData = { type: "FeatureCollection", features: [] }
      return cachedData
    } finally {
      cacheLoadPromise = null
    }
  })()

  return cacheLoadPromise
}

export async function GET() {
  try {
    // Load GeoJSON data
    const geoJsonData = await loadParkingStructuresData()

    // Return the complete FeatureCollection
    return NextResponse.json(geoJsonData, {
      headers: {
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

