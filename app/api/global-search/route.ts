import { localizedPosts } from "@/lib/blog/localized-posts";
import { blogPath, isBlogLanguage } from "@/lib/blog/i18n";
import { normalizeSearch } from "@/lib/blog/types";
import { source } from "@/lib/source";
import { policies, policyLinks } from "@/lib/policies";
export async function GET(request: Request) {
  const selected = new URL(request.url).searchParams.get("lang") ?? "ar";
  const language = isBlogLanguage(selected) ? selected : "ar";
  const posts = localizedPosts(language);
  const query = normalizeSearch(
    new URL(request.url).searchParams.get("q")?.slice(0, 120) || "",
  ).trim();
  if (query.length < 2) return Response.json([]);
  const terms = query.split(/\s+/);
  const docs = await Promise.all(
    source
      .getPages()
      .map(async (page) => ({
        title: page.data.title,
        description: page.data.description || "دليل المستخدم",
        url: page.url,
        type: "دليل المستخدم",
        text: await page.data.getText("processed"),
      })),
  );
  const index = [
    ...policyLinks.map((link) => {
      const policy = policies[link.href.slice(1)];
      return { title: link.labels[["ar", "en", "fr", "it", "de"].indexOf(language)], description: policy.description, url: link.href, type: "السياسات والدعم", text: [...link.labels, ...policy.sections.flatMap((section) => [section.title, section.text ?? "", ...(section.items ?? [])])].join(" ") };
    }),
    ...posts.map((post) => ({
      title: post.title,
      description: post.excerpt,
      url: blogPath(language, post.slug),
      type: post.category,
      text: [
        ...post.tags,
        ...post.sections.flatMap((s) => [
          s.title,
          ...s.paragraphs,
          ...(s.bullets || []),
        ]),
      ].join(" "),
    })),
    ...docs,
    {
      title: "باقات RedERP والأسعار",
      description: "الباقات وإضافات المستخدمين والتدريب والخصم السنوي.",
      url: "/eg#pricing",
      type: "النظام",
      text: "اسعار اشتراك باقات مستخدمين تدريب",
    },
    {
      title: "وحدات RedERP",
      description: "المحاسبة والمبيعات والمشتريات والمخزون والتصنيع.",
      url: "/eg#platform",
      type: "النظام",
      text: "الوحدات الامكانيات الحسابات مخازن تصنيع HRMS",
    },
  ];
  const matches = index
    .flatMap((item) => {
      const title = normalizeSearch(item.title);
      const description = normalizeSearch(item.description);
      const all = normalizeSearch(
        `${item.title} ${item.description} ${item.text}`,
      );
      if (!terms.every((term) => all.includes(term))) return [];
      return [
        {
          ...item,
          score: terms.reduce(
            (score, term) =>
              score +
              (title.includes(term) ? 6 : description.includes(term) ? 3 : 1),
            0,
          ),
        },
      ];
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 30)
    .map(({ text, score, ...result }) => {
      void text;
      void score;
      return result;
    });
  return Response.json(matches, {
    headers: { "Cache-Control": "public, max-age=300, s-maxage=3600" },
  });
}
