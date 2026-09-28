import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { markets } from '../../_data/markets';
import HomePageClient from '../../home-page-client';
import { words, languageIndex, type InternationalLanguage } from '../../_data/international';
import { marketAlternates } from '@/lib/market-seo';
const locales = ['en','fr','it','de'];
export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(markets).flatMap(country => locales.map(locale => ({ country, locale }))); }
export async function generateMetadata({ params }: { params: Promise<{ country: string; locale: string }> }): Promise<Metadata> {
  const { country, locale } = await params;
  if (!markets[country] || !locales.includes(locale)) notFound();
  const name = new Intl.DisplayNames([locale], { type: 'region' }).of(country.toUpperCase());
  const index = languageIndex(locale as InternationalLanguage);
  return { title: `RedERP ${['ERP software','Logiciel ERP','Software ERP','ERP-Software'][index]} — ${name} | Red Technology`, description: words.description[index], alternates: marketAlternates(country, locale), openGraph: { title: `RedERP — ${name}`, description: words.description[index], url: `/${country}/${locale}`, locale, type: 'website' } };
}
export default async function LocalizedHome({ params }: { params: Promise<{ country: string; locale: string }> }) {
  const { country, locale } = await params;
  if (!markets[country] || !locales.includes(locale)) notFound();
  return <HomePageClient market={markets[country]} initialLanguage={locale as InternationalLanguage}/>;
}
