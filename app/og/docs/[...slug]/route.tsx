import { source } from '@/lib/source';
import { notFound } from 'next/navigation';
import { generateOGImage } from 'fumadocs-ui/og';
import { appName, getPageImageUrl } from '@/lib/shared';

export const revalidate = false;

export async function GET(_req: Request, { params }: RouteContext<'/og/docs/[...slug]'>) {
  const { slug } = await params;
  const page = source.getPage(slug.slice(0, -1));
  if (!page) notFound();

  return generateOGImage({
    // The OG renderer's bundled font cannot shape the Arabic GSUB tables.
    // Keep a branded Latin cover; page metadata/content remains Arabic.
    title: /[\u0600-\u06ff]/.test(page.data.title) ? 'RedERP User Guide' : page.data.title,
    description: /[\u0600-\u06ff]/.test(page.data.description ?? '') ? 'Accounting, inventory, sales and business operations.' : page.data.description,
    site: appName,
  });
}

export function generateStaticParams() {
  return source.getPages().map((page) => ({
    lang: page.locale,
    slug: getPageImageUrl(page).segments,
  }));
}
