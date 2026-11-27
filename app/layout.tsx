import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  title: 'NV Crafts — Apps & games people love',
  description:
    'NV Crafts builds simple, delightful Android apps and games — Arrow Puzzle, Naam Jap Counter, Sudoku King and more.',
  metadataBase: new URL('https://nvcrafts.com'),
  openGraph: {
    title: 'NV Crafts',
    description: 'Simple, delightful Android apps and games.',
    url: 'https://nvcrafts.com',
    siteName: 'NV Crafts',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
