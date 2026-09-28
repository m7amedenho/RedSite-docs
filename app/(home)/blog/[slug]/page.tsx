import { posts } from "@/lib/blog/posts";
import { blogLanguages, isBlogLanguage } from "@/lib/blog/i18n";
import { blogMetadata } from "@/lib/blog/metadata";
import { BlogLanding } from "../_components/blog-landing";
import { BlogArticle, articleMetadata } from "../_components/blog-article";
export const dynamicParams = false;
export function generateStaticParams() { return [...posts.map(({slug})=>({slug})), ...blogLanguages.map((slug)=>({slug}))]; }
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({params}: Props) { const {slug}=await params; return isBlogLanguage(slug) ? blogMetadata(slug) : articleMetadata(slug,"ar"); }
export default async function Page({params}: Props) { const {slug}=await params; return isBlogLanguage(slug) ? <BlogLanding language={slug} /> : <BlogArticle language="ar" slug={slug} />; }
