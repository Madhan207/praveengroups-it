import type { MetadataRoute } from "next";

import { getBusinesses, getDivisions, getPosts, getServices } from "@/lib/api";
import { SITE_URL } from "@/lib/constants";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [divisions, businesses, services, posts] = await Promise.all([
    getDivisions(),
    getBusinesses(),
    getServices(),
    getPosts(),
  ]);

  const staticRoutes = [
    "/",
    "/about",
    "/ecosystem",
    "/plans",
    "/community",
    "/contact",
    "/leadership",
    "/careers",
    "/blog",
    "/milestones",
    "/industries",
    "/portfolio",
    "/insights",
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

  const businessRoutes = businesses.map((b) => ({
    url: `${SITE_URL}/businesses/${b.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const serviceRoutes = services.map((s) => ({
    url: `${SITE_URL}/corporate-functions/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const postRoutes = posts.map((p) => ({
    url: `${SITE_URL}/blog/${p.slug}`,
    lastModified: p.published_at ? new Date(p.published_at) : new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    ...staticRoutes,
    ...divisionRoutes,
    ...businessRoutes,
    ...serviceRoutes,
    ...postRoutes,
  ];
}
