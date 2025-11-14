import { NextResponse } from "next/server"
import { stat } from "fs/promises"
import { join } from "path"

const PARKING_DATA_PATH = join(process.cwd(), "data", "stationnement-voie-publique-emplacements.geojson")

async function getDatasetDate(): Promise<string | null> {
  try {
    // Get file modification date (this represents the "Dernier traitement" / last processing date)
    const fileStats = await stat(PARKING_DATA_PATH)
    const modificationDate = fileStats.mtime
    
    // Return date in YYYY-MM-DD format
    return modificationDate.toISOString().split('T')[0]
  } catch (error) {
    console.error("Error getting dataset file date:", error)
    return null
  }
}

export async function GET() {
  try {
    const datasetDate = await getDatasetDate()
    
    return NextResponse.json(
      { date: datasetDate },
      {
        headers: {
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

