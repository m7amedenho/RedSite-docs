import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { localizedPosts } from "@/lib/blog/localized-posts";
import { blogPath, blogText, type BlogLanguage } from "@/lib/blog/i18n";
import { readingTime } from "@/lib/blog/types";
import { absoluteUrl, jsonLd } from "@/lib/site";
import { BlogIndex } from "./blog-index";
export function BlogLanding({language}: {language: BlogLanguage}) {
 const t=blogText(language); const posts=localizedPosts(language);const categories=[...new Set(posts.map(p=>p.category))];
  const featured = posts.find((p) => p.slug === "rederp-vs-odoo")!;
  const articles = posts.map(
    ({ sections, sources, comparison, publishedAt, ...post }) => ({
      ...post,
      publishedAt,
      minutes: readingTime({
        ...post,
        sections,
        sources,
        comparison,
        publishedAt,
      }),
    }),
  );
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: t("مجلة RedERP"),
            url: absoluteUrl(blogPath(language)),
            inLanguage: language,
            hasPart: posts.map((post) => ({
              "@type": "Article",
              headline: post.title,
              url: absoluteUrl(blogPath(language, post.slug)),
            })),
          }),
        }}
      />
      <section className="blog-hero">
        <div className="blog-maze" aria-hidden="true" />
        <div>
          <p className="blog-intro">{t("مجلة RedERP للأعمال")}</p>
          <h1>{t("افهم عملياتك.")}<br />{t("واتخذ القرار بثقة.")}</h1>
          <p>{t("أدلة عملية، مقارنات واضحة، ومعرفة محلية تساعدك على إدارة شركتك من أول مستند إلى آخر تقرير.")}</p>
          <a href="#articles" className="blog-solid-button">{t("استكشف المكتبة")}</a>
        </div>
        <Link href={blogPath(language, featured.slug)} className="blog-featured">
          <Image
            src={featured.image}
            alt={featured.imageAlt}
            width={1200}
            height={800}
            priority
            sizes="(max-width: 850px) 100vw, 45vw"
          />
          <div>
            <span>{t("اختيار المحرر · مقارنات الأنظمة")}</span>
            <h2>{featured.title}</h2>
            <p>{t("ابدأ من احتياجات شركتك، لا من اسم البرنامج.")}</p>
          </div>
        </Link>
      </section>
      <div className="blog-page-width">
        <BlogIndex language={language} articles={articles} categories={categories} />
        <details className="blog-article-directory">
          <summary>{t("كل المقالات")}</summary>
          <ul>{posts.map((post) => <li key={post.slug}><Link href={blogPath(language, post.slug)}>{post.title}</Link></li>)}</ul>
        </details>
        <aside className="blog-consultation">
          <div>
            <h2>{t("هل تحتاج خطة تناسب شركتك؟")}</h2>
            <p>{t("ناقش دورة العمل مع فريق Red Technology. الاستشارات مجانية دائما.")}</p>
          </div>
          <Link href={language === "ar" ? "/eg#contact" : `/eg/${language}#contact`}>{t("احجز استشارة مجانية")}</Link>
        </aside>
      </div>
    </>
  );
}
