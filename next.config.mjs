/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export for Cloudflare Pages: the site is fully static
  // (all pages force-static, no API routes, no server actions).
  output: 'export',
  // Pages serves directory index.html files, so every route is
  // exported as <route>/index.html. Without this, the six blog
  // routes ending in ".html" would export as "<name>.html.html"
  // files that no static host serves at the ".html" URL.
  trailingSlash: true,
  // Redirects and security headers moved to public/_redirects
  // and public/_headers (Cloudflare Pages reads those at the edge;
  // next.config redirects/headers are ignored with output: 'export').
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    // next/image optimization needs a server; with a static export
    // images are served as-is from public/.
    unoptimized: true,
  },
}

export default nextConfig
