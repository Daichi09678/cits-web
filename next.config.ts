import path from "node:path";
import type { NextConfig } from "next";

// Ada package-lock.json liar di C:\Users\hp sehingga Next salah mendeteksi
// workspace root (seluruh folder home ikut dipindai/di-watch -> dev lambat).
// Kunci root ke folder frontend ini.
const projectRoot = path.resolve(process.cwd());

const nextConfig: NextConfig = {
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: {
    unoptimized: true,
  },
  serverExternalPackages: ["postgres"],
  turbopack: {
    root: projectRoot,
  },
  outputFileTracingRoot: projectRoot,
  async redirects() {
    return [
      { source: "/tim", destination: "/about#tim-kami", permanent: true },
      { source: "/team", destination: "/about#tim-kami", permanent: true },
      { source: "/tentang-kami", destination: "/about", permanent: true },
      { source: "/portofolio", destination: "/portfolio", permanent: true },
      { source: "/layanan", destination: "/services", permanent: true },
      { source: "/produk", destination: "/products", permanent: true },
      { source: "/hubungi-kami", destination: "/contact", permanent: true },
      { source: "/kontak", destination: "/contact", permanent: true },
    ];
  },
  onDemandEntries: {
    maxInactiveAge: 10 * 60 * 1000,
    pagesBufferLength: 16,
  },
};

export default nextConfig;
