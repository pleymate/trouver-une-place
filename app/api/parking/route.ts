import { NextRequest, NextResponse } from "next/server"

const PARIS_PARKING_API = "https://opendata.paris.fr/api/explore/v2.1/catalog/datasets/stationnement-voie-publique-emplacements/records"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const limit = parseInt(searchParams.get("limit") || "100", 10)
    const offset = parseInt(searchParams.get("offset") || "0", 10)
    
    // API has a maximum limit of 100 records per request
    const actualLimit = Math.min(limit, 100)

    const response = await fetch(`${PARIS_PARKING_API}?limit=${actualLimit}&offset=${offset}`, {
      headers: {
        Accept: "application/json",
      },
    })

    if (!response.ok) {
      const errorText = await response.text()
      return NextResponse.json(
        { error: `API returned status ${response.status}: ${errorText}` },
        { status: response.status }
      )
    }

    const data = await response.json()

    return NextResponse.json(data, {
      headers: {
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

