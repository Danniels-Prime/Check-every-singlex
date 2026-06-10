import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "LiveLex",
    short_name: "LiveLex",
    description: "Real-time transcription with instant word definitions",
    start_url: "/",
    display: "standalone",
    background_color: "#111318",
    theme_color: "#111318",
    orientation: "any",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
