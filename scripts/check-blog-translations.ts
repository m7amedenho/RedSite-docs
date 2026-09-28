import { posts } from "../lib/blog/posts";
import { redlineTranslations } from "../lib/blog/redline-translations";
import en from "../lib/blog/translations/en.json";
import fr from "../lib/blog/translations/fr.json";
import it from "../lib/blog/translations/it.json";
import de from "../lib/blog/translations/de.json";

const source = new Set<string>();
function collect(value: unknown, key = "") {
  if (["slug", "url", "image", "publishedAt"].includes(key)) return;
  if (typeof value === "string" && /[\u0600-\u06ff]/.test(value)) source.add(value);
  else if (Array.isArray(value)) value.forEach((item) => collect(item));
  else if (value && typeof value === "object") Object.entries(value).forEach(([name, item]) => collect(item, name));
}
collect(posts);
for (const [language, machine] of Object.entries({ en, fr, it, de })) {
  const dictionary: Record<string, string> = { ...machine, ...redlineTranslations[language] };
  const missing = [...source].filter((text) => !dictionary[text]?.trim() || /[\u0600-\u06ff]/.test(dictionary[text]));
  if (missing.length) throw new Error(language + ": incomplete translations: " + JSON.stringify(missing));
  console.log(language + ": " + source.size + " translated strings across " + posts.length + " articles");
}
