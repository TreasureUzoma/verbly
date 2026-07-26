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
        src: "/assets/logo.png",
        sizes: "any",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    categories: ["education", "lifestyle"],
    prefer_related_applications: false,
  }
}
