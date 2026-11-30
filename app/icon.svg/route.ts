import { NextResponse } from "next/server"

// Edge Runtime is required for Cloudflare Pages
export const runtime = 'edge'

/**
 * Route handler for serving the icon.svg favicon.
 * This is required for Cloudflare Pages deployment which requires Edge Runtime.
 */
export async function GET() {
  // Keep in sync with public/logo.svg
  const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Trouver une place"> <defs> <linearGradient id="tup-bg" x1="0" y1="0" x2="1" y2="1"> <stop offset="0" stop-color="#3B82F6"/> <stop offset="1" stop-color="#1D4ED8"/> </linearGradient> </defs> <rect width="64" height="64" rx="14" fill="url(#tup-bg)"/> <path d="M12 55h40" stroke="#93C5FD" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="4 5" opacity=".7"/> <path fill="#FFFFFF" d="M32 55c-1.1 0-2.1-.5-2.8-1.4C22.4 44.4 15 35.8 15 26a17 17 0 0 1 34 0c0 9.8-7.4 18.4-14.2 27.6-.7.9-1.7 1.4-2.8 1.4z"/> <path fill="#1D4ED8" fill-rule="evenodd" d="M24.3 15.5h8.6a6.75 6.75 0 0 1 0 13.5h-3.1v8h-5.5zm5.5 4.6v4.3h2.9a2.15 2.15 0 0 0 0-4.3z"/> </svg>`

  return new NextResponse(svgContent, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=86400",
    },
  })
}

