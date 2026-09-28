export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://redtch.com"
).replace(/\/$/, "");
export const absoluteUrl = (path: string) => `${siteUrl}${path}`;
export const jsonLd = (value: unknown) =>
  JSON.stringify(value).replace(/</g, "\\u003c");
