import type { Metadata } from 'next';
import HomePageClient from './home-page-client';
import { markets } from './_data/markets';

export const metadata: Metadata = {
  title: 'REDERP | نظام تخطيط موارد المؤسسات من Red Technology',
  description:
    'نظام RedERP متكامل لإدارة الحسابات والمخزون والمبيعات والتصنيع من منصة واحدة، مدعوم بخبرة Red Technology.',
};

export default function HomePage() {
  return <HomePageClient market={markets.eg} />;
}
