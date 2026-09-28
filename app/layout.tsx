import './global.css';
import type { Metadata } from 'next';
import { siteUrl, jsonLd } from '@/lib/site';
import { founder } from '@/lib/founder';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd([
          { '@context': 'https://schema.org', '@type': 'Organization', '@id': `${siteUrl}/#organization`, name: 'Red Technology', alternateName: ['REDTCH', 'ريد تك', 'ريد تكنولوجي'], url: siteUrl, founder, telephone: '+201118480046', logo: `${siteUrl}/blog/red-technology.svg` },
          { '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${siteUrl}/#website`, name: 'RedERP', alternateName: ['RED ERP', 'Red Technology', 'REDTCH', 'ريد تك'], url: siteUrl, publisher: { '@id': `${siteUrl}/#organization` } }
        ]) }}/>
        {children}
      </body>
    </html>
  );
}
