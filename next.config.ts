import type { NextConfig } from "next"

const nextConfig: NextConfig = {}

module.exports = {
  images: {
    remotePatterns: [
      new URL("https://www.sunny-delices.fr/**"),
      new URL("https://sucredorgeetpaindepices.fr/**"),
    ],
  },
}

export default nextConfig
