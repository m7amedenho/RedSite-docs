"use client";
import { useDeferredValue, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { normalizeSearch } from "@/lib/blog/types";
import { blogText, blogPath, blogDate, type BlogLanguage } from "@/lib/blog/i18n";
export type Summary = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  image: string;
  imageAlt: string;
  minutes: number;
  publishedAt: string;
};
export function BlogIndex({
  articles,
  categories,
  language = "ar",
}: {
  articles: Summary[];
  categories: string[];
  language?: BlogLanguage;
}) {
  const t = blogText(language);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("الكل");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const deferred = normalizeSearch(useDeferredValue(query));
  const filtered = articles.filter(
    (post) =>
      (category === "الكل" || category === post.category) &&
      normalizeSearch(
        [post.title, post.excerpt, ...post.tags].join(" "),
      ).includes(deferred),
  );
  const ordered =
    sort === "title"
      ? [...filtered].sort((a, b) => a.title.localeCompare(b.title, language))
      : [...filtered].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  const pages = Math.max(1, Math.ceil(ordered.length / 9));
  const current = Math.min(page, pages);
  return (
    <section className="blog-library" id="articles">
      <div className="blog-library-head">
        <h2>{t("المكتبة العملية")}</h2>
        <span aria-live="polite">{filtered.length} {t("مقال")}</span>
      </div>
      <div className="blog-filters">
        <label>{t("ابحث في المكتبة")}<input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder={t("ابحث بعنوان أو موضوع أو دولة…")}
            type="search"
          />
        </label>
        <label>{t("ترتيب المقالات")}<select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              setPage(1);
            }}
          >
            <option value="newest">{t("الأحدث أولا")}</option>
            <option value="title">{t("حسب العنوان")}</option>
          </select>
        </label>
      </div>
      <div className="blog-categories" role="group" aria-label={t("تصنيف المقالات")}>
        {["الكل", ...categories].map((item) => (
          <button
            key={item}
            aria-pressed={category === item}
            onClick={() => {
              setCategory(item);
              setPage(1);
            }}
          >
            {t(item)}
          </button>
        ))}
      </div>
      <div className="blog-grid">
        {ordered.slice((current - 1) * 9, current * 9).map((post) => (
          <article className="blog-card" key={post.slug}>
            <Link
              href={blogPath(language, post.slug)}
              className="blog-card-image"
              tabIndex={-1}
              aria-hidden="true"
            >
              <Image
                src={post.image}
                alt=""
                width={900}
                height={600}
                sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw"
              />
            </Link>
            <div>
              <span className="blog-card-category">{post.category}</span>
              <h3>
                <Link href={blogPath(language, post.slug)}>{post.title}</Link>
              </h3>
              <p>{post.excerpt}</p>
              <footer>
                <span>{post.minutes} {t("دقائق قراءة")}</span>
                <time dateTime={post.publishedAt}>{blogDate(post.publishedAt, language)}</time>
              </footer>
            </div>
          </article>
        ))}
      </div>
      {!filtered.length ? (
        <div className="blog-empty">
          <h3>{t("لا توجد مقالات مطابقة")}</h3>
          <p>{t("جرّب كلمة أبسط أو اعرض كل التصنيفات.")}</p>
          <button
            onClick={() => {
              setQuery("");
              setCategory("الكل");
              setPage(1);
            }}
          >{t("عرض كل المقالات")}</button>
        </div>
      ) : null}
      <nav className="blog-pagination" aria-label={t("صفحات المقالات")}>
        <button disabled={current === 1} onClick={() => setPage(current - 1)}>{t("السابق")}</button>
        <span>{t("صفحة")} {current} {t("من")} {pages}
        </span>
        <button
          disabled={current === pages}
          onClick={() => setPage(current + 1)}
        >{t("التالي")}</button>
      </nav>
    </section>
  );
}
