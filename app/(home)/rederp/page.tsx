import type { Metadata } from 'next';
import SalesPage from './sales-page';
import { markets } from '../_data/markets';

const entryPrice = markets.eg.annual[0] / 10;

export const metadata: Metadata = {
  title: 'RedERP | نظام حسابات ومخزون ومبيعات للمصانع والتوزيع ومكاتب المحاسبة',
  description: `RedERP للمصانع وشركات التجارة والتوزيع ومكاتب المحاسبة: حسابات ومخزون ومبيعات وتصنيع في نظام واحد. الاشتراك يبدأ من ${entryPrice} ج.م شهريا، وديمو ببيانات دخول جاهزة تجربه من غير ما تسأل حد.`,
  alternates: { canonical: '/rederp' },
  openGraph: {
    title: 'RedERP | نظام واحد لشغلك، وسعر تعرفه قبل ما تكلم حد',
    description: 'اختار قطاعك، شوف اللي بيتغير، وجرّب النظام بنفسك ببيانات دخول جاهزة على الصفحة.',
    url: 'https://redtch.com/rederp',
    type: 'website',
  },
};

export default function RedErpSalesPage() {
  return <SalesPage market={markets.eg} />;
}
