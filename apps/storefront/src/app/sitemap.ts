import { MetadataRoute } from "next"

const BASE = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:8000"

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/store", "/privacy", "/terms", "/contact"]
  return routes.map((route) => ({
    url: `${BASE}/pk${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.7,
  }))
}
