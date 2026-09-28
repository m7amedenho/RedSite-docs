import { posts } from "../lib/blog/posts";
import { mkdir, readFile, writeFile } from "node:fs/promises";

// Download translation drafts for public editorial content. No credentials,
// customer data, runtime requests, or automatic publication are involved.
const locales = ["en", "fr", "it", "de"];
const strings = new Set<string>();
function collect(value: unknown, key = "") {
  if (["slug", "url", "image", "publishedAt"].includes(key)) return;
  if (typeof value === "string") { if (/[\u0600-\u06ff]/.test(value)) strings.add(value); }
  else if (Array.isArray(value)) value.forEach((item) => collect(item));
  else if (value && typeof value === "object") Object.entries(value).forEach(([name, item]) => collect(item, name));
}
async function main() {
collect(posts);
await mkdir("lib/blog/translations", { recursive: true });
const separator = "\n[REDSPLIT]\n";
async function request(items: string[], locale: string): Promise<string[]> {
  const url = new URL("https://translate.googleapis.com/translate_a/single");
  Object.entries({ client: "gtx", sl: "ar", tl: locale, dt: "t", q: items.join(separator) }).forEach(([key, value]) => url.searchParams.set(key, value));
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(30000) });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      const text = data[0].map((part: string[]) => part[0] ?? "").join("");
      const result = text.split(/\s*\[\s*REDSPLIT\s*\]\s*/i).map((part: string) => part.trim().replace(/Red\s*ERP/gi, "RedERP").replace(/ERP\s*Next/gi, "ERPNext"));
      if (result.length === items.length && result.every(Boolean)) return result;
      if (items.length > 1) return (await Promise.all(items.map((item) => request([item], locale)))).flat();
      throw new Error("Invalid translation response");
    } catch (error) {
      if (attempt === 3) throw error;
      await new Promise((resolve) => setTimeout(resolve, 1000 * (attempt + 1)));
    }
  }
  throw new Error("Translation failed");
}
await Promise.all(locales.map(async (locale) => {
  const file = `lib/blog/translations/${locale}.json`;
  let dictionary: Record<string, string> = {};
  try { dictionary = JSON.parse(await readFile(file, "utf8")); } catch {}
  const remaining = [...strings].filter((text) => !dictionary[text]);
  let done = 0;
  while (done < remaining.length) {
    const batch: string[] = [];
    let length = 0;
    while (done + batch.length < remaining.length) {
      const text = remaining[done + batch.length];
      if (batch.length && length + text.length > 1200) break;
      batch.push(text); length += text.length + separator.length;
    }
    const translated = await request(batch, locale);
    batch.forEach((source, index) => { dictionary[source] = translated[index]; });
    done += batch.length;
    await writeFile(file, JSON.stringify(dictionary, null, 2) + "\n");
    console.log(`${locale}: ${done}/${remaining.length}`);
  }
}));
}
void main().catch((error) => { console.error(error); process.exitCode = 1; });
