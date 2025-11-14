import { NextResponse } from "next/server"
import { stat } from "fs/promises"
import { join } from "path"

/**
 * Path to the parking data GeoJSON file
 */
const PARKING_DATA_PATH = join(process.cwd(), "data", "stationnement-voie-publique-emplacements.geojson")

/**
 * Gets the dataset modification date from the file system.
 * This represents when the dataset was last updated/processed.
 * 
 * @returns Date string in YYYY-MM-DD format, or null on error
 */
async function getDatasetDate(): Promise<string | null> {
  try {
    const fileStats = await stat(PARKING_DATA_PATH)
    const modificationDate = fileStats.mtime
    
    // Return date in YYYY-MM-DD format
    return modificationDate.toISOString().split('T')[0]
  } catch (error) {
    console.error("Error getting dataset file date:", error)
    return null
  }
}

/**
 * API route handler for fetching parking dataset metadata.
 * Returns the last modification date of the dataset file.
 * 
 * @returns NextResponse with dataset date or error
 */
export async function GET() {
  try {
    const datasetDate = await getDatasetDate()
    
    return NextResponse.json(
      { date: datasetDate },
      {
        headers: {
          // Cache for 1 hour, allow stale content for 24 hours
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      }
    )
  } catch (error) {
    console.error("Error fetching dataset metadata:", error)
    return NextResponse.json(
      { error: "Failed to fetch dataset metadata" },
      { status: 500 }
    )
  }
}

