import { source } from '@/lib/source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';
import { RootProvider } from 'fumadocs-ui/provider/next';
import { Inter } from 'next/font/google';
const inter = Inter({ subsets: ['latin'] });

export default function Layout({ children }: LayoutProps<'/docs'>) {
  return (
    <div className={inter.className}><RootProvider><DocsLayout tree={source.getPageTree()} {...baseOptions()}>
      {children}
    </DocsLayout></RootProvider></div>
  );
}
