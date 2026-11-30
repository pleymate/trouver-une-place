import { NextResponse } from "next/server"

// Edge Runtime is required for Cloudflare Pages
export const runtime = 'edge'

/**
 * Route handler for serving the icon.svg favicon.
 * This is required for Cloudflare Pages deployment which requires Edge Runtime.
 */
export async function GET() {
  // Keep in sync with public/logo.svg
  const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Trouver une place"> <rect width="64" height="64" rx="14" fill="#FFFFFF"/> <g transform="scale(.4) translate(-20 -20)"> <path fill="#075CB8" d="M58.1 111.5A51.5 51.5 0 1 1 141.9 111.5L102.6 166.8Q100 170.4 97.4 166.8Z"/> <path fill="#FFFFFF" fill-rule="evenodd" d="M78.5 57.5H104A19.75 19.75 0 0 1 104 97H93V113.5H78.5ZM93 69V85H102A8 8 0 0 0 102 69Z"/> </g> </svg>`

  return new NextResponse(svgContent, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=86400",
    },
  })
}

