import { IBM_Plex_Sans_Arabic } from 'next/font/google';
import './home.css';
import './redesign.css';
import './polish.css';
import './mobile-polish.css';
import { founder } from '@/lib/founder';
import { absoluteUrl, jsonLd } from '@/lib/site';

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600'],
  variable: '--font-red-arabic',
  display: 'swap',
});

export default function Layout({ children }: LayoutProps<'/'>) {
  return <div className={`${ibmPlexArabic.variable} home-shell`}><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({ "@context": "https://schema.org", "@type": "Organization", name: "Red Technology", url: absoluteUrl("/"), founder }) }} />{children}</div>;
}
