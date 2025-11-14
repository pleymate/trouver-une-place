# TrouverUnePlace.com

A free web application to help users find parking spots in Paris using the Paris Open Data API. Features include interactive maps, heatmaps, and filtering capabilities.

## Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Beautiful, accessible component library
- **react-icons** - Icon library
- **Mapbox GL** - Interactive maps with theme-aware styling

## Getting Started

First, install dependencies:

```bash
npm install
```

### Mapbox Setup

This project uses Mapbox for the interactive map. You'll need to set up a Mapbox access token:

1. Sign up for a free account at [Mapbox](https://www.mapbox.com/)
2. Get your access token from the [Mapbox account page](https://account.mapbox.com/access-tokens/)
3. Create a `.env.local` file in the root directory:
   ```
   NEXT_PUBLIC_MAPBOX_TOKEN=your_mapbox_token_here
   NEXT_PUBLIC_SITE_URL=https://yourdomain.com
   ```
   
   **Note:** Replace `https://yourdomain.com` with your actual domain for SEO purposes (see SEO Setup section below).

The map will automatically use the dark or light style based on your website's theme.

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## SEO Setup

This project includes comprehensive SEO optimizations for search engines. Follow these steps to complete the SEO setup:

### 1. Environment Variables

Add your production site URL to `.env.local`:

```bash
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

**Important:** Replace `https://yourdomain.com` with your actual domain name. This URL is used for:
- Canonical URLs
- Open Graph images
- Structured data (JSON-LD)
- Sitemap generation
- Multi-language alternates (hreflang)

### 2. Open Graph Image

Create an Open Graph image for social media sharing:

1. Create an image file named `og-image.png` (1200x630 pixels recommended)
2. Place it in the `public/` directory
3. The image should represent your application and include your branding

**Tools for creating OG images:**
- [Canva](https://www.canva.com/templates/EAE-xnQaJQk-og-image-template/)
- [Figma](https://www.figma.com/community/file/850872977873946260)
- [OG Image Generator](https://og-image.vercel.app/)

### 3. Verify SEO Implementation

After deploying, verify your SEO setup:

#### Sitemap
- Check: `https://yourdomain.com/sitemap.xml`
- Should return XML with your site URLs and language alternates

#### Robots.txt
- Check: `https://yourdomain.com/robots.txt`
- Should allow crawling and reference your sitemap

#### Web Manifest
- Check: `https://yourdomain.com/manifest.json`
- Should return JSON with app metadata

#### Structured Data
- Use [Google Rich Results Test](https://search.google.com/test/rich-results)
- Enter your URL and verify WebApplication schema is detected

#### Meta Tags
- Use [Open Graph Debugger](https://www.opengraph.xyz/) or [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)
- Verify Open Graph and Twitter Card tags are correct

### 4. Submit to Search Engines

#### Google Search Console
1. Go to [Google Search Console](https://search.google.com/search-console)
2. Add your property (domain or URL prefix)
3. Verify ownership
4. Submit your sitemap: `https://yourdomain.com/sitemap.xml`

#### Bing Webmaster Tools
1. Go to [Bing Webmaster Tools](https://www.bing.com/webmasters)
2. Add your site
3. Verify ownership
4. Submit your sitemap

### 5. SEO Features Included

This project includes the following SEO optimizations:

- ✅ **Comprehensive Metadata**
  - Title templates with defaults
  - Meta descriptions
  - Keywords array
  - Author and publisher information

- ✅ **Open Graph Tags**
  - Facebook, LinkedIn, and other social platforms
  - Multi-language support
  - Image previews

- ✅ **Twitter Cards**
  - Large image cards
  - Optimized for Twitter sharing

- ✅ **Structured Data (JSON-LD)**
  - WebApplication schema
  - Feature lists
  - Geographic targeting (Paris)
  - Data catalog references

- ✅ **Sitemap**
  - Dynamic generation
  - Multi-language alternates
  - Change frequency and priority

- ✅ **Robots.txt**
  - Search engine directives
  - API route blocking
  - Sitemap reference

- ✅ **Web Manifest**
  - PWA support
  - Mobile app-like experience
  - Theme colors

- ✅ **Multi-language SEO**
  - Hreflang tags for all supported languages
  - Language alternates in metadata
  - Canonical URLs

- ✅ **Security Headers**
  - X-Content-Type-Options
  - X-Frame-Options
  - X-XSS-Protection
  - Referrer-Policy

- ✅ **Performance Optimizations**
  - Image optimization
  - Compression enabled
  - Responsive viewport

### 6. SEO Best Practices

1. **Keep Content Fresh**: Update parking data regularly to maintain relevance
2. **Monitor Performance**: Use Google Search Console to track impressions, clicks, and rankings
3. **Update Keywords**: Regularly review and update keywords in `app/page.tsx` and `app/layout.tsx`
4. **Check Mobile Usability**: Ensure your site is mobile-friendly (already optimized)
5. **Page Speed**: Monitor Core Web Vitals in Search Console
6. **Backlinks**: Consider getting backlinks from Paris-related websites and parking directories

### 7. Useful SEO Tools

- [Google Search Console](https://search.google.com/search-console) - Monitor search performance
- [Google Rich Results Test](https://search.google.com/test/rich-results) - Test structured data
- [PageSpeed Insights](https://pagespeed.web.dev/) - Check page performance
- [Schema.org Validator](https://validator.schema.org/) - Validate structured data
- [Open Graph Debugger](https://www.opengraph.xyz/) - Preview social media sharing
- [Screaming Frog SEO Spider](https://www.screamingfrog.co.uk/seo-spider/) - Crawl and audit your site

## Project Structure

```
├── app/              # Next.js App Router pages
├── components/       # React components
│   └── ui/          # shadcn/ui components
├── lib/             # Utility functions
└── public/          # Static assets
```

## Adding shadcn/ui Components

To add new shadcn/ui components, use:

```bash
npx shadcn@latest add [component-name]
```

For example:
```bash
npx shadcn@latest add button
npx shadcn@latest add card
```

## Git Hooks

This project includes a pre-commit hook that automatically increments the minor version in `package.json` every time you commit. The version will increment from `0.1.0` → `0.2.0` → `0.3.0`, etc.

The hook is located at `.git/hooks/pre-commit` and runs automatically before each commit.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [shadcn/ui Components](https://ui.shadcn.com)
- [react-icons](https://react-icons.github.io/react-icons/)
- [Paris Open Data](https://opendata.paris.fr/)
