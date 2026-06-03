import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/nav/Navbar';

const playfair = Playfair_Display({
  variable: '--font-display',
  subsets: ['latin'],
  display: 'swap',
});

const inter = Inter({
  variable: '--font-body',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Ads4you — You name it, we build it',
  description:
    'Ads4you delivers websites, AI automation, custom software, and growth strategy for anyone who needs tech to grow their business.',
  openGraph: {
    title: 'Ads4you — You name it, we build it',
    description: 'Websites · AI Automation · Claude/Codex Engineering · Growth Strategy · Content',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
