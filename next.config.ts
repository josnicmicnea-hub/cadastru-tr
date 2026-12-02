import type { NextConfig } from "next";
import { legacyServiceSlugs } from "./src/lib/site-data";

const nextConfig: NextConfig = {
  /* Old service pages were merged into six categories; keep their links working. */
  async redirects() {
    return Object.entries(legacyServiceSlugs).map(([from, to]) => ({
      source: `/servicii/${from}`,
      destination: `/servicii/${to}`,
      permanent: true,
    }));
  },
};

export default nextConfig;
