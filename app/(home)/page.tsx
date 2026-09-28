import type { Metadata } from 'next';
import HomePageClient from './home-page-client';
import { markets } from './_data/markets';

export const metadata: Metadata = {
  title: 'RedERP | برنامج حسابات وإدارة أعمال من ريد تك REDTCH',
  description:
    'RedERP من ريد تك REDTCH: نظام ERP لإدارة الحسابات والمخزون والمبيعات والتصنيع، مع Redline للمندوبين. مبني على ERPNext؛ احجز استشارتك المجانية.',
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return <HomePageClient market={markets.eg} />;
}
