import type { MetadataRoute } from "next";
import { ROUTES, SITE_URL } from "@/lib/site";
import { STORIES, storyHref } from "@/lib/stories";
import { GRADUATES, graduateHref, isDraft } from "@/src/data/alumni";

export default function sitemap(): MetadataRoute.Sitemap {
  // Alumni profiles join the sitemap only once the graduate has approved them.
  const profiles = GRADUATES.filter((g) => !isDraft(g)).map((g) => graduateHref(g.slug));
  const paths = [...ROUTES, ...STORIES.map((s) => storyHref(s.slug)), ...profiles];
  return paths.map((path) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : path === "/privacy" || path === "/terms" ? 0.3 : 0.8,
  }));
}
