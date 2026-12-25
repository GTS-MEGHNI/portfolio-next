import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  output: "standalone",
  // This project keeps its AI instructions in CLAUDE.md, so stop `next dev` generating AGENTS.md.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  images: {
    // The default of 75 visibly smears skin and hair in the portrait.
    qualities: [92],
  },
};

export default nextConfig;
