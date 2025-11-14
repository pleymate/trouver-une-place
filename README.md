# TrouverUnePlace.com

A free web application to help users find parking spots in Paris using the Paris Open Data API. Features include interactive maps, heatmaps, and filtering capabilities.

## Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Beautiful, accessible component library
- **MapLibre GL** - Free, open-source interactive maps with theme-aware styling

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the result.

## Map Setup

This project uses **MapLibre GL** (free, open-source) for the interactive map and **Nominatim** (OpenStreetMap) for address search. **No API keys or tokens are required!**

The map automatically uses the dark or light style based on your website's theme.

## Deployment to Cloudflare Pages

### Prerequisites

1. **Cloudflare Account**: Sign up for a free account at [cloudflare.com](https://www.cloudflare.com)
2. **Git Repository**: Your code should be in a Git repository (GitHub, GitLab, or Bitbucket)

### Build Settings

In Cloudflare Pages, configure:

- **Framework preset**: `Next.js`
- **Build command**: `npm install --legacy-peer-deps && npm run build && npm run pages:build`
- **Build output directory**: `.vercel/output/static`
- **Node.js version**: `20` (or latest LTS)

**Note**: The `--legacy-peer-deps` flag is needed for Next.js 16 compatibility with `@cloudflare/next-on-pages`.

### Environment Variables (Optional)

If you need to set up SEO, add in Cloudflare Pages settings:

- `NEXT_PUBLIC_SITE_URL` - Your production domain (e.g., `https://yourdomain.com`)

### Custom Domain

1. In your Cloudflare Pages project, go to **"Custom domains"**
2. Click **"Set up a custom domain"**
3. Enter your domain name
4. Follow the DNS configuration instructions

## Project Structure

```
├── app/              # Next.js App Router pages
├── components/       # React components
│   └── ui/          # shadcn/ui components
├── lib/             # Utility functions
├── public/          # Static assets
└── scripts/         # Build-time scripts
```

## Adding shadcn/ui Components

To add new shadcn/ui components:

```bash
npx shadcn@latest add [component-name]
```

## Data Processing

Parking data is processed at build time and served as static files for optimal performance on Cloudflare Pages Edge Runtime. The build script (`scripts/generate-static-data.js`) automatically:

- Simplifies GeoJSON data
- Generates optimized static files
- Creates metadata files

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [shadcn/ui Components](https://ui.shadcn.com)
- [Paris Open Data](https://opendata.paris.fr/)
