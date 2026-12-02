/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: the site is pure HTML/CSS/JS and can be hosted on any
  // static host (Cloudflare Pages recommended — unlimited bandwidth).
  output: 'export',

  // Static hosts cannot run the Next.js image optimizer.
  images: { unoptimized: true },

  // Trailing slashes keep static-host URLs clean and predictable.
  trailingSlash: true,

  reactStrictMode: true,

  // Keep bundles lean; no source maps in production builds.
  productionBrowserSourceMaps: false,
};

export default nextConfig;
