import type { MetadataRoute } from "next";

import { getAllDocs, getCategories } from "@/lib/docs";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${site.url}${path}`;

  return [
    { url: url("/"), changeFrequency: "weekly", priority: 1 },
    { url: url("/docs"), changeFrequency: "weekly", priority: 0.9 },
    ...getCategories().map((category) => ({
      url: url(`/docs/${category.slug}`),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...getAllDocs().map((doc) => ({
      url: url(doc.href),
      lastModified: doc.updated ?? doc.date,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
