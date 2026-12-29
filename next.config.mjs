/** @type {import('next').NextConfig} */
const nextConfig = {
  // Builds plain files into out/, so any static host can serve the site.
  output: 'export',
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
