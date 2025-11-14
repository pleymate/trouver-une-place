# TrouverUnePlace.com

A free web application to help users find parking spots in Paris using the Paris Open Data API. Features include interactive maps, heatmaps, and filtering capabilities.

## Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Beautiful, accessible component library
- **react-icons** - Icon library
- **MapLibre GL** - Free, open-source interactive maps with theme-aware styling

## Getting Started

First, install dependencies:

```bash
npm install
```

### Map Setup

This project uses **MapLibre GL** (free, open-source) for the interactive map and **Nominatim** (OpenStreetMap) for address search. **No API keys or tokens are required!**

The map will automatically use the dark or light style based on your website's theme.

**Note:** If you need to set up SEO, create a `.env.local` file:
   ```
   NEXT_PUBLIC_SITE_URL=https://yourdomain.com
   ```
   Replace `https://yourdomain.com` with your actual domain for SEO purposes (see SEO Setup section below).

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Deployment to Cloudflare Pages (Free Plan)

Follow these step-by-step instructions to deploy your Next.js application to Cloudflare Pages using their free plan.

### Prerequisites

1. **Cloudflare Account**: Sign up for a free account at [cloudflare.com](https://www.cloudflare.com)
2. **Git Repository**: Your code should be in a Git repository (GitHub, GitLab, or Bitbucket)
3. **Node.js**: Ensure you have Node.js installed locally (for testing builds)

### Step 1: Install Cloudflare Next.js Adapter

Cloudflare Pages requires a special adapter to run Next.js applications. Install it as a dev dependency:

**Important Note for Next.js 16**: The `@cloudflare/next-on-pages` package currently only officially supports Next.js up to version 15.5.2. If you're using Next.js 16 (like this project), you'll need to use the `--legacy-peer-deps` flag:

```bash
npm install --save-dev @cloudflare/next-on-pages@^1.13.16 --legacy-peer-deps
```

**Alternative**: Cloudflare recommends using the [OpenNext adapter](https://opennext.js.org/cloudflare) for newer Next.js versions. However, `@cloudflare/next-on-pages` should still work with Next.js 16 using the legacy peer deps flag.

### Step 2: Update package.json Scripts

Add a build script for Cloudflare Pages. Update your `package.json` scripts section:

```json
"scripts": {
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "eslint",
  "pages:build": "npx @cloudflare/next-on-pages"
}
```

### Step 3: Update next.config.ts

Add the Cloudflare adapter configuration to your `next.config.ts`:

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ... existing config ...
  
  // Cloudflare Pages compatibility
  output: 'standalone',
  
  // ... rest of your config ...
};

export default nextConfig;
```

**Note**: The `output: 'standalone'` setting is optional but recommended for Cloudflare Pages.

### Step 4: Create wrangler.toml (Optional but Recommended)

Create a `wrangler.toml` file in your project root for Cloudflare Pages configuration:

```toml
name = "trouveruneplace"
compatibility_date = "2024-01-01"
pages_build_output_dir = ".vercel/output/static"
```

### Step 5: Push Your Code to Git

Make sure all your changes are committed and pushed to your Git repository:

```bash
git add .
git commit -m "Add Cloudflare Pages configuration"
git push origin main
```

### Step 6: Connect Repository to Cloudflare Pages

1. **Log in to Cloudflare Dashboard**
   - Go to [dash.cloudflare.com](https://dash.cloudflare.com)
   - Sign in with your Cloudflare account

2. **Navigate to Pages**
   - Click on **"Workers & Pages"** in the left sidebar
   - Click **"Create application"**
   - Select **"Pages"** tab
   - Click **"Connect to Git"**

3. **Authorize Git Provider**
   - Choose your Git provider (GitHub, GitLab, or Bitbucket)
   - Authorize Cloudflare to access your repositories
   - Select the repository containing your Next.js project

### Step 7: Configure Build Settings

In the Cloudflare Pages setup form, configure the following:

- **Project name**: `trouveruneplace` (or your preferred name)
- **Production branch**: `main` (or `master` if that's your default branch)
- **Framework preset**: `Next.js` (Cloudflare will auto-detect this)
- **Build command**: `npm install --legacy-peer-deps && npm run build && npm run pages:build`
  - **Note**: The `--legacy-peer-deps` flag is needed for Next.js 16 compatibility
  - **Note**: The `prebuild` script automatically downloads the parking data files from Paris Open Data API before building
- **Build output directory**: `.vercel/output/static`
- **Root directory**: `/` (leave as default unless your project is in a subdirectory)
- **Node.js version**: `20` (or latest LTS version)

### Step 8: Set Environment Variables (If Needed)

If your project uses environment variables (like `NEXT_PUBLIC_SITE_URL`):

1. In the Cloudflare Pages project settings, go to **"Settings"** → **"Environment Variables"**
2. Click **"Add variable"**
3. Add your variables:
   - **Variable name**: `NEXT_PUBLIC_SITE_URL`
   - **Value**: `https://your-project-name.pages.dev` (or your custom domain)
   - **Environment**: Select **"Production"**, **"Preview"**, or **"Both"**
4. Click **"Save"**

**Important**: After adding environment variables, you'll need to trigger a new deployment for them to take effect.

### Step 9: Deploy

1. Click **"Save and Deploy"** in the Cloudflare Pages setup
2. Cloudflare will start building your project
3. You can watch the build progress in real-time
4. Once complete, your site will be live at: `https://your-project-name.pages.dev`

### Step 10: Custom Domain (Optional)

To use your own domain:

1. In your Cloudflare Pages project, go to **"Custom domains"**
2. Click **"Set up a custom domain"**
3. Enter your domain name (e.g., `trouveruneplace.com`)
4. Follow the DNS configuration instructions
5. Cloudflare will automatically provision SSL certificates

### Step 11: Verify Deployment

After deployment, verify everything works:

1. **Visit your site**: Open `https://your-project-name.pages.dev`
2. **Check build logs**: Review any warnings or errors in the Cloudflare dashboard
3. **Test functionality**: Verify maps, search, and all features work correctly
4. **Check SEO files**: Verify `/sitemap.xml`, `/robots.txt`, and `/manifest.json` are accessible

### Troubleshooting

#### Build Fails

- **Check Node.js version**: Ensure you're using Node.js 18+ in build settings
- **Review build logs**: Check the detailed logs in Cloudflare Pages dashboard
- **Test locally**: Run `npm run build` locally to verify your Next.js build works. The `pages:build` step may not work on Windows locally, but this is fine - it will work correctly on Cloudflare's Linux build environment
- **Next.js 16 compatibility**: If using Next.js 16, ensure you installed dependencies with `--legacy-peer-deps`. You may need to configure Cloudflare Pages to use `npm install --legacy-peer-deps` in the build settings
- **Windows local testing**: If `npm run pages:build` fails on Windows with an "ENOENT" error, this is expected. The build will work fine on Cloudflare Pages (which uses Linux). You can still test your Next.js build with `npm run build`

#### Environment Variables Not Working

- **Redeploy**: Environment variables require a new deployment to take effect
- **Check naming**: Ensure variable names match exactly (case-sensitive)
- **Verify scope**: Make sure variables are set for the correct environment (Production/Preview)

#### Map or API Routes Not Working

- **Check API routes**: Cloudflare Pages supports Next.js API routes
- **Verify CORS**: If calling external APIs, ensure CORS headers are properly configured
- **Check console**: Use browser developer tools to check for errors

### Continuous Deployment

Cloudflare Pages automatically deploys:
- **Production**: Every push to your main branch
- **Preview**: Every pull request gets its own preview URL

You can disable auto-deployments in **Settings** → **Builds & deployments** if needed.

### Free Plan Limits

The Cloudflare Pages free plan includes:
- ✅ Unlimited sites
- ✅ Unlimited requests
- ✅ 500 builds per month
- ✅ Custom domains
- ✅ Automatic SSL certificates
- ✅ Global CDN
- ✅ Preview deployments for pull requests

### Additional Resources

- [Cloudflare Pages Documentation](https://developers.cloudflare.com/pages/)
- [Next.js on Cloudflare Pages Guide](https://developers.cloudflare.com/pages/framework-guides/nextjs/)
- [Cloudflare Community](https://community.cloudflare.com/)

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
