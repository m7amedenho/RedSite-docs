import type { MetadataRoute } from "next";
import { posts } from "@/lib/blog/posts";
import { blogLanguages, blogPath } from "@/lib/blog/i18n";
import { markets } from "./(home)/_data/markets";
import { source } from "@/lib/source";
import { absoluteUrl } from "@/lib/site";
import { policyLinks } from "@/lib/policies";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    ...policyLinks.map((link) => ({ url: absoluteUrl(link.href), changeFrequency: "monthly" as const, priority: 0.4 })),
    { url: absoluteUrl("/team/m7amedenho"), changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/rederp"), changeFrequency: "monthly", priority: 0.9 },
    ...blogLanguages.map((language) => ({ url: absoluteUrl(blogPath(language)), changeFrequency: "weekly" as const, priority: 0.8 })),
    ...Object.keys(markets).map((code) => ({
      url: absoluteUrl(`/${code}`),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...Object.keys(markets).flatMap((code) =>
      ["en", "fr", "it", "de"].map((language) => ({
        url: absoluteUrl(`/${code}/${language}`),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
    ),
    ...posts.flatMap((post) => blogLanguages.map((language) => ({
      url: absoluteUrl(blogPath(language, post.slug)),
      lastModified: post.publishedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }))),
    ...source.getPages().filter((page) => page.url !== "/docs/test").map((page) => ({
      url: absoluteUrl(page.url),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
