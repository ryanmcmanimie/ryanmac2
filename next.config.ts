import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Tailscale (100.64.0.0/10) so dev pages opened from other devices hydrate.
  allowedDevOrigins: ["100.*.*.*"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.prismic.io",
      },
    ],
  },
};

export default nextConfig;
