import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "Shree Perforators", short_name: "Shree Perforators", start_url: "/", display: "standalone", background_color: "#f4f2ed", theme_color: "#0e1a2b", icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }] };
}
