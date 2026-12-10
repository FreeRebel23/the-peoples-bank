import type { MetadataRoute } from "next";
import { routes } from "@/lib/routes";
import { absolute } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...Object.keys(routes)].map(route => ({ url: absolute(route) }));
}
