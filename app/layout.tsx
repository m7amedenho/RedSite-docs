import './global.css';
import type { Metadata } from 'next';
import { siteUrl, jsonLd } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: { icon: '/blog/red-technology.svg' },
  openGraph: { siteName: 'RedERP — Red Technology', type: 'website', images: [{ url: '/blog/strategy.jpg', width: 1200, height: 800, alt: 'Red Technology — ERP & Business Solutions' }] },
  twitter: { card: 'summary_large_image', images: ['/blog/strategy.jpg'] },
  title: 'RedERP | نظام متكامل لإدارة الأعمال',
  description: 'RedERP من Red Technology: الحسابات والمبيعات والمشتريات والمخزون والتصنيع في منصة مترابطة.',
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ar" suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({ '@context': 'https://schema.org', '@type': 'Organization', name: 'Red Technology', url: siteUrl, telephone: '+201118480046', logo: `${siteUrl}/blog/red-technology.svg` }) }}/>
        {children}
      </body>
    </html>
  );
}
