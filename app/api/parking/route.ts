import { NextResponse } from "next/server"
import { readFile } from "fs/promises"
import { join } from "path"
import type { GeoJSON } from "geojson"

/**
 * Path to the parking data GeoJSON file
 */
const PARKING_DATA_PATH = join(process.cwd(), "data", "stationnement-voie-publique-emplacements.geojson")

/**
 * In-memory cache for parsed GeoJSON data to avoid re-reading the file on every request
 */
let cachedData: GeoJSON.FeatureCollection | null = null

/**
 * Promise for ongoing file load operation (prevents concurrent loads)
 */
let cacheLoadPromise: Promise<GeoJSON.FeatureCollection> | null = null

/**
 * Loads parking data from GeoJSON file with caching.
 * Uses in-memory cache and promise deduplication to optimize performance.
 * 
 * @returns Promise resolving to GeoJSON FeatureCollection
 */
async function loadParkingData(): Promise<GeoJSON.FeatureCollection> {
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
      const fileContent = await readFile(PARKING_DATA_PATH, "utf-8")
      const data = JSON.parse(fileContent) as GeoJSON.FeatureCollection
      cachedData = data.type === "FeatureCollection" ? data : { type: "FeatureCollection", features: [] }
      return cachedData
    } catch (error) {
      console.error("Error loading parking data file:", error)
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
      const props = feature.properties as Record<string, unknown>
      // TypeScript type narrowing: we know it's a Point from the filter above
      if (feature.geometry.type !== "Point") {
        throw new Error("Expected Point geometry")
      }
      const coords = feature.geometry.coordinates as [number, number]
      
      // Extract only essential properties
      const placal = typeof props?.placal === "number" ? props.placal : undefined
      const plarel = typeof props?.plarel === "number" ? props.plarel : undefined
      const regpri = typeof props?.regpri === "string" ? props.regpri : ""
      
      // Calculate weight (parking count)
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
    const geoJsonData = await loadParkingData()
    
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
    return NextResponse.json(
      { error: "Failed to fetch parking data" },
      { status: 500 }
    )
  }
}

