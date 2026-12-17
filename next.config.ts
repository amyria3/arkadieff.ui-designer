import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Reines HTML in `out/`: läuft auf jedem Hoster, kein neuer Anbieter-Zwang.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
