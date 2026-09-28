import type { Metadata } from "next";
import { blogAlternates, blogLocale, blogText, blogPath, type BlogLanguage } from "./i18n";
export function blogMetadata(language: BlogLanguage): Metadata {
  const t = blogText(language);
  return { title: `${t("مجلة RedERP")} | ERP`, description: t("أدلة عملية، مقارنات واضحة، ومعرفة محلية تساعدك على إدارة شركتك من أول مستند إلى آخر تقرير."), alternates: { ...blogAlternates(language), types: { "application/rss+xml": `/blog/feed.xml?lang=${language}` } }, openGraph: { title: t("مجلة RedERP"), url: blogPath(language), type: "website", locale: blogLocale[language], images: [{ url: "/blog/strategy.jpg", width: 1200, height: 800 }] } };
}
