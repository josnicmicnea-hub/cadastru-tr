import type { NextConfig } from "next";
import { legacyServiceSlugs } from "./src/lib/site-data";

const nextConfig: NextConfig = {
  /* Old service URLs, including the former laser-scanning page, stay reachable. */
  async redirects() {
    return Object.entries(legacyServiceSlugs).map(([from, to]) => ({
      source: `/servicii/${from}`,
      destination: `/servicii/${to}`,
      permanent: true,
    }));
  },
};

export default nextConfig;
