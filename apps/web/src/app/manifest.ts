import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Beautiful Trade Journal",
    short_name: "Trade Journal",
    description:
      "The Beautiful Trade Journal — the self-hosted, open-source trade journal.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "any",
    background_color: "#08080a",
    theme_color: "#08080a",
    categories: ["finance", "productivity"],
    icons: [
      { src: "/icons/btj-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/btj-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icons/btj-512-maskable.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
