export type Section = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
};
export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  image: string;
  imageAlt: string;
  publishedAt: string;
  sections: Section[];
  sources?: { title: string; url: string }[];
  comparison?: { criterion: string; red: string; other: string }[];
};
export const publicationDate = "2026-09-28";
export function section(
  title: string,
  paragraphs: string[],
  bullets?: string[],
): Section {
  return { title, paragraphs, bullets };
}
export const normalizeSearch = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي");
export function readingTime(post: Post) {
  const words = [
    post.title,
    post.excerpt,
    ...post.sections.flatMap((s) => [
      s.title,
      ...s.paragraphs,
      ...(s.bullets || []),
    ]),
  ]
    .join(" ")
    .split(/\s+/).length;
  return Math.max(2, Math.ceil(words / 180));
}
