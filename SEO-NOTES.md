# SEO implementation and publishing checklist

## Implemented

- Stable 200 homepage, canonical URL, brand aliases and WebSite/Organization identities.
- Canonical user guide with real introductory documentation instead of starter content.
- Dedicated Redline page for sales-representative software queries, linked from the footer, docs, sitemap and search.
- All articles have topic-specific tags exposed in metadata and BlogPosting keywords/about; translated pages retain localized tags and their own canonical/hreflang URLs.
- Author identity and profile links remain attached to articles.

## Search intent map

| Intent | Target |
| --- | --- |
| RedERP / RED ERP / REDTCH / ريد تك | / |
| برنامج حسابات / ERP for businesses | country homepages + accounting articles |
| برنامج مندوبين / Redline | /blog/redline-sales-representatives |
| تطبيق لحظة / Lahza | /blog/lahza-app |
| Odoo / SAP Business One / NetSuite / Zoho One / QuickBooks comparisons | respective /blog/rederp-vs-* articles |
| المخزون / المبيعات / المشتريات / التصنيع / HRMS | respective existing operations articles |
| Tax compliance | respective country tax articles |
| RedERP user guide | /docs |

## Remaining external requirements

1. Deploy to the correct public domain; localhost cannot be indexed by Google.
2. Set NEXT_PUBLIC_SITE_URL to the canonical production domain.
3. Verify ownership in Google Search Console (optional GOOGLE_SITE_VERIFICATION supports HTML token), and submit /sitemap.xml.
4. Inspect canonical homepage, guide, blog, Redline and representative articles using URL Inspection / Rich Results Test.
5. Human-review translated accounting/tax content. Do not publish invented testimonials, affiliations, competitor claims or security certifications.
6. Expand country pages with genuinely helpful local content; currency-only variants can be treated as near duplicates.
7. Review Search Console query and indexing reports after crawling. Sitelinks, snippets, positions and indexing are Google's decisions, not guarantees.

No keyword density targets or hidden keyword blocks. Google does not use meta keywords for ranking; tags describe article topics, while visible helpful content and meaningful links are the real focus.
