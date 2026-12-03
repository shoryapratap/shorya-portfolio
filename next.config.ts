import type { NextConfig } from "next";

const isGithubActions = process.env.GITHUB_ACTIONS === "true";

const nextConfig: NextConfig = {
  output: "export",
  basePath: isGithubActions ? "/shorya-portfolio" : "",
  env: {
    NEXT_PUBLIC_BASE_PATH: isGithubActions ? "/shorya-portfolio" : "",
  },
  images: {
    unoptimized: true,
  },
  devIndicators: false,
  experimental: {
    agentUpgrade: "security",
  },
};

export default nextConfig;