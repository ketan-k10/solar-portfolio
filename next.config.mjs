/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export → deploys to Netlify / GitHub Pages / any static host. The 3D
  // experience is a client island; the 2D fallback is prerendered into the HTML
  // so crawlers and no-WebGL visitors still get real content.
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  reactStrictMode: true,
};

export default nextConfig;
