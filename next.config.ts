import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  async rewrites() {
    return {
      beforeFiles: [
        // The bundled app's sign-in screen requests this image from the site root.
        { source: "/Reform_Icon_Outline.png", destination: "/app/Reform_Icon_Outline.png" },
      ],
      fallback: [
        { source: "/app", destination: "/app/index.html" },
        { source: "/app/:path*", destination: "/app/index.html" },
      ],
    };
  },
  async headers() {
    return [
      {
        source: "/downloads/Reform.exe",
        headers: [{ key: "Content-Disposition", value: 'attachment; filename="Reform.exe"' }],
      },
    ];
  },
};
export default nextConfig;
