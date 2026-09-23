import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Batzorig (Batuukka) — Mongolian Full-Stack Developer",
    short_name: "Batzorig",
    description:
      "Batzorig, known as Batuukka, is an experienced Mongolian full-stack developer building SaaS, AI agents & Kubernetes cloud systems.",
    start_url: "/",
    display: "standalone",
    background_color: "#030303",
    theme_color: "#030303",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
