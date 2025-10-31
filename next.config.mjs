/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: process.env.NODE_ENV === 'production' ? '/my-3d-portfolio' : '',
  assetPrefix: process.env.NODE_ENV === 'production' ? '/my-3d-portfolio/' : '',
  images: {
    unoptimized: true
  }
}

module.exports = nextConfig