import type { NextConfig } from "next";

// GitHub Pages serves this as a static project site at
// https://xiuyechen.github.io/scrollytelling-clone/ — so it needs a static
// export (no server) and a basePath/assetPrefix matching the repo name,
// otherwise all the JS/CSS asset URLs resolve to the wrong path.
const repoName = "scrollytelling-clone";

const nextConfig: NextConfig = {
  output: "export",
  basePath: `/${repoName}`,
  assetPrefix: `/${repoName}/`,
  images: {
    unoptimized: true, // next/image optimization requires a server; static export can't do it
  },
};

export default nextConfig;
