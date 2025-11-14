# SEO Setup Checklist for trouveruneplace.com

## ✅ Completed Steps

- [x] Domain purchased: `trouveruneplace.com`
- [x] `NEXT_PUBLIC_SITE_URL` environment variable configured
- [x] Sitemap configured (`/sitemap.xml`)
- [x] Robots.txt configured (`/robots.txt`)
- [x] Meta tags and structured data configured
- [x] Redirects from old domain configured

## 🔧 Next Steps to Get Indexed by Search Engines

### 1. **Configure Domain in Cloudflare Pages**

1. Go to your Cloudflare Pages dashboard
2. Select your project
3. Go to **Custom domains** section
4. Add `trouveruneplace.com` as a custom domain
5. Configure DNS records as instructed (usually CNAME or A records)
6. Ensure SSL/TLS is enabled (automatic with Cloudflare)

### 2. **Set Up Redirects in Cloudflare**

**Option A: Via Cloudflare Pages Dashboard**
- In Pages settings, add redirect rules to redirect `trouver-une-place.pages.dev` → `trouveruneplace.com`

**Option B: Via Cloudflare Workers/Page Rules**
- Create a Page Rule or Worker to handle redirects

**Option C: Via _redirects file** (already created in `public/_redirects`)

### 3. **Google Search Console** (Most Important)

1. **Sign up**: Go to [Google Search Console](https://search.google.com/search-console)
2. **Add property**: Add `https://trouveruneplace.com`
3. **Verify ownership**: Choose one method:
   - **DNS verification** (recommended): Add TXT record to your domain
   - **HTML file upload**: Download verification file and add to `public/` folder
   - **HTML tag**: Add meta tag to your site (already configured in layout.tsx)
4. **Submit sitemap**: Once verified, go to Sitemaps section and submit:
   - `https://trouveruneplace.com/sitemap.xml`
5. **Request indexing**: Use "URL Inspection" tool to request indexing of your homepage
6. **Monitor**: Check for any crawl errors or issues

### 4. **Bing Webmaster Tools**

1. **Sign up**: Go to [Bing Webmaster Tools](https://www.bing.com/webmasters)
2. **Add site**: Add `https://trouveruneplace.com`
3. **Verify ownership**: Similar to Google (DNS, file, or meta tag)
4. **Submit sitemap**: Submit `https://trouveruneplace.com/sitemap.xml`
5. **Request indexing**: Submit your homepage URL for indexing

### 5. **Verify Technical SEO**

Before submitting, verify these URLs are accessible:

- ✅ `https://trouveruneplace.com/` - Homepage loads correctly
- ✅ `https://trouveruneplace.com/sitemap.xml` - Sitemap is accessible
- ✅ `https://trouveruneplace.com/robots.txt` - Robots.txt is accessible
- ✅ `https://trouveruneplace.com/manifest.json` - Manifest is accessible
- ✅ Old domain redirects work: `https://trouver-une-place.pages.dev/` → `https://trouveruneplace.com/`

### 6. **Create Open Graph Image** (Optional but Recommended)

Your metadata references `/og-image.png` but it doesn't exist. Create a 1200x630px image:

- **Option A**: Create manually and add to `public/og-image.png`
- **Option B**: Use a tool like [og-image.vercel.app](https://og-image.vercel.app) or generate programmatically
- **Option C**: Remove the og-image reference from `app/layout.tsx` if you don't want to use one

### 7. **Additional SEO Best Practices**

- **Backlinks**: Reach out to relevant directories, local business listings, and Paris-related websites
- **Social Media**: Share your site on social platforms (helps with initial indexing)
- **Content Updates**: Regularly update content to signal active site to search engines
- **Page Speed**: Ensure fast loading times (Cloudflare Pages should handle this well)
- **Mobile-Friendly**: Verify mobile responsiveness (should already be configured)

### 8. **Monitor Progress**

After submission, monitor:

- **Google Search Console**: Check indexing status, search performance, and any errors
- **Bing Webmaster Tools**: Monitor indexing and search performance
- **Search Results**: Search for "site:trouveruneplace.com" on Google and Bing to see indexed pages
- **Analytics**: Set up Google Analytics or similar to track traffic

## Expected Timeline

- **Initial indexing**: 1-7 days (can be faster with active promotion)
- **Full site indexing**: 1-4 weeks
- **Ranking improvements**: 2-6 months (depends on competition and SEO efforts)

## Important Notes

1. **DNS Propagation**: After configuring DNS, wait 24-48 hours for full propagation
2. **SSL Certificate**: Ensure SSL is active (should be automatic with Cloudflare)
3. **Canonical URLs**: Your site already uses canonical URLs correctly
4. **Structured Data**: JSON-LD schema is already configured in layout.tsx
5. **Mobile-First**: Ensure your site is mobile-friendly (already configured)

## Quick Verification Commands

Test these URLs after deployment:

```bash
# Check sitemap
curl https://trouveruneplace.com/sitemap.xml

# Check robots.txt
curl https://trouveruneplace.com/robots.txt

# Check redirect (should return 301)
curl -I https://trouver-une-place.pages.dev/

# Check homepage
curl -I https://trouveruneplace.com/
```

## Need Help?

- [Google Search Console Help](https://support.google.com/webmasters)
- [Bing Webmaster Tools Help](https://www.bing.com/webmasters/help)
- [Cloudflare Pages Docs](https://developers.cloudflare.com/pages/)

