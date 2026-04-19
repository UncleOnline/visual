import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // Project Pages are served at uncleonline.github.io/visual/, so everything
  // must be prefixed with /visual in production builds. Dev keeps it at root.
  basePath: isProd ? "/visual" : "",
  assetPrefix: isProd ? "/visual/" : undefined,
};

export default nextConfig;
