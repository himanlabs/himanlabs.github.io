import type { MetadataRoute } from "next";
import { basePath, siteUrl } from "@/lib/data";
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: `${basePath}/`,
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
