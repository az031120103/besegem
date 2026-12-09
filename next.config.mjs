/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export for Cloudflare Pages: the site is fully static
  // (all pages force-static, no API routes, no server actions).
  output: 'export',
  // No trailingSlash: blog routes no longer end in ".html", so each
  // route exports as a flat "<route>.html" file that Cloudflare
  // serves directly at the clean URL (no "/.html/" redirect).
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
