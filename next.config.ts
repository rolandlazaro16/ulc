import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "http", hostname: "localhost", port: "8080" },
      { protocol: "https", hostname: "**" },
    ],
  },
  // API rewrites are enabled only when NEXT_PUBLIC_API_URL is explicitly set
  // (i.e. when a real Spring Boot backend is deployed and configured).
  // Without this guard, Vercel serverless functions crash trying to reach
  // localhost:8080 which does not exist in the cloud environment.
  ...(process.env.NEXT_PUBLIC_API_URL
    ? {
        async rewrites() {
          return [
            {
              source: "/api/:path*",
              destination: `${process.env.NEXT_PUBLIC_API_URL}/api/:path*`,
            },
          ];
        },
      }
    : {}),
};

export default nextConfig;
