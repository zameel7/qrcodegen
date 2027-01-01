import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        // The site moved to qrcode.manyby.one.
        source: "/:path*",
        has: [{ type: "host", value: "qrcode.zameel7.me" }],
        destination: "https://qrcode.manyby.one/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        // Dynamic-code redirects and shared QR pages should never appear in search.
        source: "/:prefix(go|qr)/:id*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/:prefix(dashboard|login|plan)",
        headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
      },
    ];
  },
};

export default nextConfig;
