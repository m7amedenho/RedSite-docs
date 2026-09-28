import { IBM_Plex_Sans_Arabic } from 'next/font/google';
import './home.css';
import './redesign.css';
import './polish.css';
import './mobile-polish.css';
import './applications.css';
import './help.css';

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600'],
  variable: '--font-red-arabic',
  display: 'swap',
});

export default function Layout({ children }: LayoutProps<'/'>) {
  return <div className={`${ibmPlexArabic.variable} home-shell`}>{children}</div>;
}
