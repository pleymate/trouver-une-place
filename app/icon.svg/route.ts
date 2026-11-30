import { NextResponse } from "next/server"

// Edge Runtime is required for Cloudflare Pages
export const runtime = 'edge'

/**
 * Route handler for serving the icon.svg favicon.
 * This is required for Cloudflare Pages deployment which requires Edge Runtime.
 */
export async function GET() {
  // Keep in sync with public/logo.svg
  const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#155DFC" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Trouver une place"> <circle cx="12" cy="12" r="10"/> <path d="M9 17V7h4a3 3 0 0 1 0 6H9"/> </svg>`

  return new NextResponse(svgContent, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=86400",
    },
  })
}

