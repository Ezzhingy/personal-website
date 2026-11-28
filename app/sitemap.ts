import type { MetadataRoute } from "next";
import { SITE_URL, posts, projectSlugs } from "@/constants/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL },
    ...posts.map((post) => ({
      url: `${SITE_URL}/${post.slug}`,
      lastModified: post.datePublished,
    })),
    ...projectSlugs.map((slug) => ({ url: `${SITE_URL}/${slug}` })),
  ];
}
