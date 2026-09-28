import "server-only";
import { posts } from "./posts";
import type { Post } from "./types";
import type { BlogLanguage } from "./i18n";
import en from "./translations/en.json";
import fr from "./translations/fr.json";
import it from "./translations/it.json";
import de from "./translations/de.json";
import { redlineTranslations } from "./redline-translations";

const dictionaries: Record<string, Record<string, string>> = { en, fr, it, de };
export function localizedPosts(language: BlogLanguage): Post[] {
  if (language === "ar") return posts;
  const dictionary = { ...dictionaries[language], ...redlineTranslations[language] };
  function visit(value: unknown, key = ""): unknown {
    if (["slug", "url", "image", "publishedAt"].includes(key)) return value;
    if (typeof value === "string") return dictionary[value] ?? value;
    if (Array.isArray(value)) return value.map((item) => visit(item));
    if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([name, item]) => [name, visit(item, name)]));
    return value;
  }
  return visit(posts) as Post[];
}
