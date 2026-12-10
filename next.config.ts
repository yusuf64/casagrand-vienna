import type { NextConfig } from "next";

const wpHost = process.env.NEXT_PUBLIC_WP_API_URL
  ? new URL(process.env.NEXT_PUBLIC_WP_API_URL).hostname
  : "casagrand-vienna.local";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: wpHost,
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: wpHost,
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
