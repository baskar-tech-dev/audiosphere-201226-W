
import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_ACTIONS === "true";

const nextConfig: NextConfig = {
  output: "export",

  basePath: isGithubPages ? "/audiosphere" : "",

  images: {
    unoptimized: true,
  },

  trailingSlash: true,
};

export default nextConfig;
