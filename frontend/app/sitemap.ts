import type { MetadataRoute } from "next";

import { getDivisions, getServices } from "@/lib/api";
import { SITE_URL } from "@/lib/constants";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [divisions, services] = await Promise.all([getDivisions(), getServices()]);

  const staticRoutes = [
    "/",
    "/about",
    "/ecosystem",
    "/plans",
    "/community",
    "/contact",
    "/privacy-policy",
    "/terms",
  ].map((route) => ({
    url: `${SITE_URL}${route === "/" ? "" : route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "/" ? 1 : 0.8,
  }));

  const divisionRoutes = divisions.map((d) => ({
    url: `${SITE_URL}/ecosystem/${d.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const serviceRoutes = services.map((s) => ({
    url: `${SITE_URL}/corporate-functions/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  return [...staticRoutes, ...divisionRoutes, ...serviceRoutes];
}
