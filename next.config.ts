import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,

  /**
   * Dev and production emit incompatible module manifests into the build dir.
   * Running a production build while `next dev` is live therefore corrupts the
   * dev server (segment-explorer / __webpack_modules__ resolution errors).
   *
   * `npm run verify` sets NEXT_DIST_DIR so verification builds land in their
   * own folder and can never touch the running dev server's .next.
   */
  distDir: process.env.NEXT_DIST_DIR || ".next",
};

export default nextConfig;
