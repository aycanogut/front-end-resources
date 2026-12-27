import type { Metadata } from 'next';
import { Instrument_Sans } from 'next/font/google';
import type { ReactNode } from 'react';
import { Sidebar } from '@/components/sidebar';
import { allResources, topics } from '@/lib/resources';
import { site } from '@/lib/site';
import './global.css';

const instrument = Instrument_Sans({ subsets: ['latin'], variable: '--font-instrument' });

const THEME_SCRIPT = `try{const t=localStorage.getItem('theme');if(t==='dark'||(t!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch{}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { type: 'website', siteName: site.name },
  twitter: { card: 'summary_large_image' },
};

const topicLinks = topics.map(({ slug, title, resources }) => ({ href: `/resources/${slug}`, label: title, count: resources.length }));

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={instrument.variable}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="min-h-dvh md:flex">
        <a
          href="#content"
          className="bg-signal text-on-signal sr-only z-50 rounded-md px-4 py-2 font-medium focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to content
        </a>
        <Sidebar
          topicLinks={topicLinks}
          total={allResources.length}
        />
        <main
          id="content"
          className="min-w-0 flex-1"
        >
          {children}
        </main>
      </body>
    </html>
  );
}
