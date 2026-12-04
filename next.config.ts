import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Vercel Compatibility
  // Ensure API routes work in serverless environments
  // and Prisma client is serverless-compatible
  // via the PrismaClient singleton in src/lib/prisma.ts
};

export default nextConfig;
