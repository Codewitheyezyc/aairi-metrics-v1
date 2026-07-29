import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Aairi Metrics Consulting Limited",
    short_name: "Aairi Metrics",
    description:
      "Professional Monitoring, Evaluation, Research, and Learning (MERL) services across Africa.",
    start_url: "/",
    display: "standalone",
    background_color: "#0a2540",
    theme_color: "#0a2540",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
