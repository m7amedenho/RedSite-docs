import { notFound } from "next/navigation";
import { posts } from "@/lib/blog/posts";
import { blogLanguages, isBlogLanguage } from "@/lib/blog/i18n";
import { BlogArticle, articleMetadata } from "../../_components/blog-article";
export const dynamicParams = false;
export function generateStaticParams() { return blogLanguages.filter((language) => language !== "ar").flatMap((slug) => posts.map((post) => ({ slug, article: post.slug }))); }
type Props = { params: Promise<{ slug: string; article: string }> };
export async function generateMetadata({ params }: Props) { const { slug, article } = await params; if (!isBlogLanguage(slug)) notFound(); return articleMetadata(article, slug); }
export default async function Page({ params }: Props) { const { slug, article } = await params; if (!isBlogLanguage(slug)) notFound(); return <BlogArticle language={slug} slug={article} />; }
