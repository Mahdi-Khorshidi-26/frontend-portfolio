import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Keeps the build rooted in this folder so a stray lockfile higher up
  // (there is one in your home directory) does not confuse the deploy.
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
