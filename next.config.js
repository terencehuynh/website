const path = require('path')

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  trailingSlash: true,
  compiler: {
    styledComponents: true,
  },
  webpack: (config) => {
    config.resolve.alias.bumbag = path.resolve(__dirname, 'src/bumbag')
    return config
  },
}

module.exports = nextConfig
