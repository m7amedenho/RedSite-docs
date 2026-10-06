import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { localizedPosts } from "@/lib/blog/localized-posts";
import { blogPath, blogText, blogDate, blogLocale, blogAlternates, type BlogLanguage } from "@/lib/blog/i18n";
import { readingTime } from "@/lib/blog/types";
import { absoluteUrl, jsonLd } from "@/lib/site";
import { ArticleTools } from "./article-tools";
import { founder } from "@/lib/founder";
export function articleMetadata(slug: string, language: BlogLanguage): Metadata {
 const t=blogText(language);const posts=localizedPosts(language);
  const post = posts.find(post=>post.slug===slug);
  if (!post) notFound();
  return {
    title: `${post.title} | ${t("مجلة RedERP")}`,
    description: post.excerpt,
    keywords: post.slug === "lahza-app" || post.slug === "delete-lahza-account" ? post.tags : [...post.tags, "RedERP", "ERPNext"],
    authors: [{ name: founder.name, url: founder.url }],
    alternates: blogAlternates(language, post.slug),
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: blogPath(language, post.slug),
      locale: blogLocale[language],
      publishedTime: post.publishedAt,
      authors: [founder.url],
      images: [
        { url: post.image, width: 1200, height: 800, alt: post.imageAlt },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },
  };
}
export function BlogArticle({slug,language}: {slug: string; language: BlogLanguage}) {
 const t=blogText(language);const posts=localizedPosts(language);
  const post = posts.find(post=>post.slug===slug);
  if (!post) notFound();
  const related = posts
    .filter(
      (item) => item.slug !== post.slug && item.category === post.category,
    )
    .slice(0, 3);
  const url = absoluteUrl(blogPath(language, post.slug));
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd([
            {
              "@context": "https://schema.org",
              "@type": "BlogPosting",
              headline: post.title,
              description: post.excerpt,
              image: absoluteUrl(post.image),
              datePublished: `${post.publishedAt}T09:00:00+03:00`,
              dateModified: `${post.publishedAt}T09:00:00+03:00`,
              author: founder,
              publisher: {
                "@type": "Organization",
                name: "Red Technology",
                url: absoluteUrl("/"),
                logo: {
                  "@type": "ImageObject",
                  url: absoluteUrl("/blog/red-technology.svg"),
                },
              },
              mainEntityOfPage: url,
              inLanguage: language,
              articleSection: post.category,
              keywords: post.tags.join(", "),
              about: post.tags.map((name) => ({ "@type": "Thing", name })),
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: t("الرئيسية"),
                  item: absoluteUrl("/"),
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: t("المجلة"),
                  item: absoluteUrl(blogPath(language)),
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: post.title,
                  item: url,
                },
              ],
            },
          ]),
        }}
      />
      <ArticleTools language={language} />
      <article className="article-page">
        <nav className="article-breadcrumb" aria-label={t("مسار التصفح")}>
          <Link href="/">{t("الرئيسية")}</Link>
          <span>/</span>
          <Link href={blogPath(language)}>{t("المجلة")}</Link>
          <span>/</span>
          <span>{post.category}</span>
        </nav>
        <header className="article-header">
          <span className="blog-card-category">{post.category}</span>
          <h1>{post.title}</h1>
          <p>{post.excerpt}</p>
          <div className="article-byline">
            <span>{t("فريق Red Technology")}</span>
            <time dateTime={post.publishedAt}>{blogDate(post.publishedAt, language)}</time>
            <span>{readingTime(post)} {t("دقائق قراءة")}</span>
          </div>
        </header>
        <Image
          className={post.slug === "lahza-app" ? "article-cover article-cover-lahza" : "article-cover"}
          src={post.image}
          alt={post.imageAlt}
          width={1200}
          height={800}
          priority
          sizes="(max-width: 1200px) 100vw, 1150px"
        />
        <div className="article-layout">
          <aside className="article-toc">
            <h2>{t("في هذا المقال")}</h2>
            <nav>
              {post.sections.map((item, index) => (
                <a href={`#section-${index}`} key={item.title}>
                  {item.title}
                </a>
              ))}
              {post.comparison ? <a href="#comparison">{t("جدول المقارنة")}</a> : null}
              {post.sources ? <a href="#sources">{t("المصادر الرسمية")}</a> : null}
            </nav>
          </aside>
          <div className="article-body">
            {post.sections.map((item, index) => (
              <section id={`section-${index}`} key={item.title}>
                <h2>{item.title}</h2>
                {item.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
                {item.bullets ? (
                  <ul>
                    {item.bullets.map((text) => (
                      <li key={text}>{text}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
            {post.comparison ? (
              <section id="comparison">
                <h2>{t("جدول المقارنة قبل التعاقد")}</h2>
                <div
                  className="article-table-wrap"
                  tabIndex={0}
                  role="region"
                  aria-label={t("جدول مقارنة قابل للتمرير")}
                >
                  <table>
                    <thead>
                      <tr>
                        <th>{t("المعيار")}</th>
                        <th>RedERP</th>
                        <th>{t("النظام المقارن")}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {post.comparison.map((row) => (
                        <tr key={row.criterion}>
                          <th scope="row">{row.criterion}</th>
                          <td>{row.red}</td>
                          <td>{row.other}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            ) : null}
            {post.sources ? (
              <section className="article-sources" id="sources">
                <h2>{t("المصادر الرسمية")}</h2>
                <p>{t("راجع المصدر الحالي قبل اعتماد متطلبات ضريبية أو شراء خطة. لا تمثل المقارنة اعتمادا أو شراكة مع الجهات المذكورة.")}</p>
                <ul>
                  {post.sources.map((source) => (
                    <li key={source.url}>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {source.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
            <aside className="article-author"><Link href="/team/m7amedenho" rel="author">محمد حامد · <span dir="ltr">@m7amedenho</span></Link><p>{language === "ar" ? "مؤسس RED وعضو فريق التطوير" : ({ en: "RED founder and development team member", fr: "Fondateur de RED et membre de l’équipe de développement", it: "Fondatore di RED e membro del team di sviluppo", de: "RED-Gründer und Mitglied des Entwicklungsteams" })[language]}</p></aside>
            <div className="article-tags">
              {post.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <aside className="article-cta">
              {post.slug === "lahza-app" ? <><h2>{t("تابع جديد لحظة.")}</h2><p>{t("Coming soon على Google Play وApp Store. سننشر روابط التحميل الرسمية عند توفرها.")}</p><Link href={language === "ar" ? "/#applications" : `/eg/${language}#applications`}>{t("استكشف تطبيقات RED")}</Link></> : <><h2>{t("حوّل المعرفة إلى تجربة عملية.")}</h2><p>{t("استشارة مجانية، وعرض للنظام على سيناريو قريب من نشاط شركتك قبل الالتزام.")}</p><Link href={language === "ar" ? "/eg#contact" : `/eg/${language}#contact`}>{t("احجز استشارة مجانية")}</Link></>}
            </aside>
          </div>
        </div>
      </article>
      {related.length ? (
        <section className="blog-related blog-page-width">
          <h2>{t("أكمل القراءة")}</h2>
          <div className="blog-grid">
            {related.map((item) => (
              <article className="blog-card" key={item.slug}>
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  width={600}
                  height={400}
                />
                <div>
                  <h3>
                    <Link href={blogPath(language, item.slug)}>{item.title}</Link>
                  </h3>
                  <p>{item.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}
