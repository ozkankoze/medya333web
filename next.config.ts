import type { NextConfig } from "next";

/**
 * /admin eski Medya 333 finans paneline aitti.
 * ESKİ_PANEL adresi tanımlıysa /admin oraya gider; tanımlı değilse
 * bu projenin referans paneline (/panel) düşer — hiçbir koşulda 404 olmaz.
 */
const eskiPanel = process.env.ESKI_PANEL_URL?.trim();

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Yalnızca yerel geliştirmede görünen Next simgesi; alt menünün üstüne biniyordu.
  devIndicators: false,
  async headers() {
    return [
      {
        source: "/:yol*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // medya333web.com aynı siteyi ikinci kez gösteriyordu; tek adres kalsın.
      {
        source: "/:yol((?!api/).*)",
        has: [{ type: "host", value: "(?:www\\.)?medya333web\\.com" }],
        destination: "https://www.medya333.com/:yol",
        permanent: true,
      },
      {
        source: "/admin",
        destination: eskiPanel || "/panel",
        permanent: false,
      },
      {
        source: "/admin/:yol*",
        destination: eskiPanel ? `${eskiPanel}/:yol*` : "/panel",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
