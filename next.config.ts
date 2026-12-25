import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  output: "standalone",
  images: {
    // The default of 75 visibly smears skin and hair in the portrait.
    qualities: [92],
  },
};

export default nextConfig;
