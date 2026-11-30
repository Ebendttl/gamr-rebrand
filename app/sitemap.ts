import type { MetadataRoute } from "next";
import { ROUTES, SITE_URL } from "@/lib/site";
import { STORIES, storyHref } from "@/lib/stories";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...ROUTES, ...STORIES.map((s) => storyHref(s.slug))];
  return paths.map((path) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : path === "/privacy" || path === "/terms" ? 0.3 : 0.8,
  }));
}
