import type { NextConfig } from "next";

// Sitio 100% estático: `next build` deja todo en /out y se puede subir a
// cualquier hosting (Vercel, Hostinger, etc.) sin servidor.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
