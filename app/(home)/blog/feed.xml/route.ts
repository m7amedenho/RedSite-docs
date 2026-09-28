import { localizedPosts } from "@/lib/blog/localized-posts";
import { blogPath, blogText, isBlogLanguage } from "@/lib/blog/i18n";
import { absoluteUrl } from "@/lib/site";

const escape = (value: string) => value.replace(/[<>&"']/g, (char) => ({
  "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;",
})[char]!);

export function GET(request: Request) {
  const selected = new URL(request.url).searchParams.get("lang") ?? "ar";
  const language = isBlogLanguage(selected) ? selected : "ar";
  const t = blogText(language);
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${escape(t("مجلة RedERP"))}</title><link>${absoluteUrl(blogPath(language))}</link><description>${escape(t("معرفة تتحول إلى تشغيل أفضل."))}</description><language>${language}</language>${localizedPosts(language).map((post) => `<item><title>${escape(post.title)}</title><link>${absoluteUrl(blogPath(language, post.slug))}</link><guid>${absoluteUrl(blogPath(language, post.slug))}</guid><description>${escape(post.excerpt)}</description><pubDate>${new Date(`${post.publishedAt}T09:00:00+03:00`).toUTCString()}</pubDate></item>`).join("")}</channel></rss>`;
  return new Response(xml, { headers: {
    "Content-Type": "application/rss+xml; charset=utf-8",
    "Cache-Control": "public, max-age=3600",
  } });
}
