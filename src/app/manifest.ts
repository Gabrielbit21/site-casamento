import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Gabriel & Luana",
    short_name: "Gabriel & Luana",
    description:
      "Site do casamento de Gabriel e Luana — 28 de agosto de 2027.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#f8f6f4",
    theme_color: "#3f4635",
    icons: [
      {
        src: "/images/monograma-gl-splash-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/images/monograma-gl-splash-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}