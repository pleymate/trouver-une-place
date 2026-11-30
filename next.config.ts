import type { NextConfig } from "next";

/**
 * Next.js configuration
 * Optimizes performance, security, and SEO
 */
const nextConfig: NextConfig = {
  // Enable gzip compression for better performance
  compress: true,
  
  // Image optimization settings
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  
  // Configure webpack to handle .geojson files as JSON (for non-Turbopack builds)
  webpack: (config) => {
    config.module.rules.push({
      test: /\.geojson$/,
      type: 'json',
    });
    return config;
  },
  
  // Turbopack configuration (Next.js 16 uses Turbopack by default)
  // Empty config to silence warning - JSON files are handled automatically
  turbopack: {},
  
  /**
   * Security and SEO headers
   * Protects against common web vulnerabilities
   */
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
    ];
  },
  
  /**
   * URL redirects for SEO purposes
   * Redirects from old Cloudflare Pages domain to new custom domain
   * Note: For Cloudflare Pages, also configure redirects in Pages dashboard
   */
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'trouver-une-place.pages.dev',
          },
        ],
        destination: 'https://trouveruneplace.com/:path*',
        permanent: true,
      },
      {
        // The FAQ page was removed
        source: '/faq',
        destination: '/',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
