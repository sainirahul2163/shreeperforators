import type { NextConfig } from "next";

/** 301s from the old shreeperforators.com .html URLs so existing rankings carry over. */
const legacy: [string, string][] = [
  ["/index.html", "/"],
  ["/shree-perforators.html", "/about"],
  ["/perforated-sheets.html", "/products"],
  ["/metal-perforated-sheets.html", "/products/perforated-sheets"],
  ["/laser-cutting.html", "/products/laser-cutting"],
  ["/interior-perforated-sheets.html", "/products/decorative-perforated-sheet"],
  ["/finished-perforated-sheets.html", "/products/perforated-sheets"],
  ["/expanded-metal-perforated-sheets.html", "/products/expanded-metal"],
  ["/wire-mesh.html", "/products/welded-wire-mesh"],
  ["/welded-mesh.html", "/products/welded-wire-mesh"],
  ["/knitted-wire-mesh.html", "/products/knitted-wire-mesh-demister-pad"],
  ["/perforated-cable-tray.html", "/products/perforated-cable-tray"],
  ["/gallery.html", "/gallery"],
  ["/video.html", "/capabilities"],
  ["/applications.html", "/industries"],
  ["/contact.html", "/contact"],
  ["/enquiry.php", "/get-a-quote"],
  ["/sitemap.html", "/products"],
  ["/locations-we-serve.html", "/locations"],
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // Jai Shree Group gallery (same storage jaishreegroup.com uses). Replace with own photos when supplied.
    remotePatterns: [
      { protocol: "https", hostname: "myhqzpnxwyytqtgoxldy.supabase.co", pathname: "/storage/v1/object/public/**" },
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/photo-**" },
    ],
  },
  async redirects() {
    return legacy.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  async headers() {
    return [{ source: "/(.*)", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ] }];
  },
};

export default nextConfig;
