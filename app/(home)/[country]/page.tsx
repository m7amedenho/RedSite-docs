import { notFound } from 'next/navigation';
import HomePageClient from '../home-page-client';
import { markets } from '../_data/markets';
import { marketAlternates } from '@/lib/market-seo';

export function generateStaticParams() {
  return Object.keys(markets).map((country) => ({ country }));
}

export async function generateMetadata({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  const market = markets[country];
  if (!market) return {};
  return { title: `RedERP في ${market.name} | Red Technology`, description: `إدارة الحسابات والمبيعات والمخزون والموارد البشرية مع RedERP في ${market.name}. تعرف على الباقات واحجز استشارة مجانية.`, alternates: marketAlternates(country), openGraph: { title: `RedERP في ${market.name}`, url: `/${country}`, locale: 'ar', type: 'website' } };
}

export default async function CountryHome({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  const market = markets[country];
  if (!market) notFound();
  return <HomePageClient market={market}/>;
}
