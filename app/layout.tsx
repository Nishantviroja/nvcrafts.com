import type { Metadata, Viewport } from 'next';
import { Sora } from 'next/font/google';
import { APPS, playUrl } from './apps';
import './globals.css';

// Sora for both headings and body text.
const sora = Sora({ subsets: ['latin'], weight: ['300', '400', '600', '700', '800'], display: 'swap' });

const SITE = 'https://nvcrafts.com';
const TITLE = 'NV Crafts — Mobile games & apps people love';
const DESCRIPTION =
  'NV Crafts is an independent studio from India creating mobile games and apps that are easy to use, fun to come back to and built with care — including Arrow Puzzle, Naam Jap Counter and Sudoku King.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: TITLE, template: '%s | NV Crafts' },
  description: DESCRIPTION,
  applicationName: 'NV Crafts',
  keywords: [
    'NV Crafts',
    'mobile games',
    'mobile apps',
    'Android games',
    'Android apps',
    'app studio India',
    'indie game studio',
    ...APPS.map((a) => a.name),
  ],
  authors: [{ name: 'NV Crafts', url: SITE }],
  creator: 'NV Crafts',
  publisher: 'NV Crafts',
  alternates: { canonical: '/' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
  openGraph: {
    type: 'website',
    url: SITE,
    siteName: 'NV Crafts',
    title: TITLE,
    description: DESCRIPTION,
    locale: 'en_US',
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
  formatDetection: { email: false, telephone: false },
};

export const viewport: Viewport = { themeColor: '#2563eb', width: 'device-width', initialScale: 1 };

// Structured data so search engines understand who we are and which apps we publish.
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE}/#org`,
      name: 'NV Crafts',
      url: SITE,
      email: 'info.nvcrafts@gmail.com',
      description: DESCRIPTION,
      address: { '@type': 'PostalAddress', addressCountry: 'IN' },
    },
    { '@type': 'WebSite', '@id': `${SITE}/#site`, url: SITE, name: 'NV Crafts', publisher: { '@id': `${SITE}/#org` } },
    ...APPS.map((a) => ({
      '@type': 'MobileApplication',
      name: a.name,
      description: a.about,
      operatingSystem: 'Android',
      applicationCategory: a.tag.toLowerCase().includes('game') ? 'GameApplication' : 'LifestyleApplication',
      image: `${SITE}${a.icon}`,
      url: playUrl(a.pkg),
      installUrl: playUrl(a.pkg),
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@id': `${SITE}/#org` },
    })),
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={sora.className}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
