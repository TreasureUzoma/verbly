import type { MetadataRoute } from "next"
import { meta } from "@workspace/data/meta"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: meta.name,
    short_name: meta.name,
    description: meta.description,
    start_url: "/home",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    orientation: "portrait",
    icons: [
      {
        src: "/assets/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/assets/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/assets/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    categories: ["education", "lifestyle"],
    prefer_related_applications: false,
  }
}
