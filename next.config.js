/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  images: {
    // Serve AVIF where the browser supports it (smaller than WebP), else WebP.
    formats: ['image/avif', 'image/webp'],
    // Optimized variants are keyed by source path; cache them for 30 days.
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
}

module.exports = nextConfig
