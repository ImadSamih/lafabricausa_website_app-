/** @type {import('next').NextConfig} */
const nextConfig = {
  // Plain static site: builds to ./out and Cloudflare serves the files
  output: 'export',
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig