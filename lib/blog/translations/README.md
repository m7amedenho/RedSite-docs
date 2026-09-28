# Blog translations

Arabic is the source content. The English, French, Italian, and German dictionaries contain machine-translated drafts of all article text. They need human editorial review, especially for tax, legal, and accounting terminology.

Translations preserve article slugs, source URLs, images, publication dates, section order, and comparison tables. They are generated ahead of time and loaded only on the server; visitors do not make translation-service requests.

Run `npx tsx scripts/translate-blog.ts` after adding Arabic content to fill missing dictionary entries. Review the resulting changes before publication.
