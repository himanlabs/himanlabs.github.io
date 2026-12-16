import type { MetadataRoute } from "next";
import { basePath, profile } from "@/lib/data";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${profile.name} — ${profile.title}`,
    short_name: profile.name,
    description: profile.tagline,
    start_url: `${basePath}/`,
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0a0a0a",
    icons: [
      {
        src: `${basePath}/joshim.jpeg`,
        sizes: "any",
        type: "image/jpeg",
      },
    ],
  };
}
