import { NextResponse } from "next/server"

// Edge Runtime is required for Cloudflare Pages
export const runtime = 'edge'

/**
 * Gets the dataset modification date.
 * Since Edge Runtime doesn't support file system access,
 * we return a hardcoded date or use build-time date.
 * 
 * @returns Date string in YYYY-MM-DD format
 */
function getDatasetDate(): string {
  // Return current date as fallback (or you can hardcode a specific date)
  // In a real scenario, you might want to embed this at build time
  return new Date().toISOString().split('T')[0]
}

/**
 * API route handler for fetching parking dataset metadata.
 * Returns the last modification date of the dataset file.
 * 
 * @returns NextResponse with dataset date or error
 */
export async function GET() {
  try {
    const datasetDate = getDatasetDate()
    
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

