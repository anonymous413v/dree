/**
 * Next.js Configuration
 * 
 * This file configures the Next.js build. Static export is enabled for
 * simple hosting (Vercel, Netlify, or any static host). Image optimization
 * uses the default loader for static export.
 * 
 * Owner: Developer
 * Non-developers should not need to change this file.
 */
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
