import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { AppProvider } from '@/lib/context';
import { Navigation } from '@/components/Navigation';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://app-omega-gray.vercel.app';
const themeInitScript = `
  try {
    const raw = localStorage.getItem('abstractionist-prefs');
    const prefs = raw ? JSON.parse(raw) : null;
    const root = document.documentElement;
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (prefs?.theme === 'dark') {
      root.classList.add('dark');
    } else if (prefs?.theme === 'light') {
      root.classList.remove('dark');
    } else {
      root.classList.toggle('dark', systemDark);
    }
  } catch {
    document.documentElement.classList.toggle('dark', window.matchMedia('(prefers-color-scheme: dark)').matches);
  }
`;

export const metadata: Metadata = {
  title: 'The Abstractionist — Understanding Engine',
  metadataBase: new URL(siteUrl),
  description: 'An interactive application for deeply understanding Natural Reality through concepts, simulations, mind games, and private reflective practice.',
  keywords: ['Natural Reality', 'meaning', 'happening', 'parallel minds', 'learning', 'understanding', 'mind games', 'reflection'],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'The Abstractionist — Understanding Engine',
    description: 'An interactive journey into how your mind builds reality through guided pathways, interactive simulations, mind games, and reflective practice.',
    siteName: 'The Abstractionist',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Abstractionist — Understanding Engine',
    description: 'An interactive journey into how your mind builds reality.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-[var(--color-bg)] text-[var(--color-text)]">
        <Script id="theme-init" strategy="beforeInteractive">
          {themeInitScript}
        </Script>
        <AppProvider>
          <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[var(--color-accent)] focus:text-white focus:rounded-lg focus:text-sm focus:font-medium">
            Skip to content
          </a>
          <div className="flex-1 flex flex-col pb-16 md:pb-0 md:pl-16">
            <div id="main-content">
              {children}
            </div>
          </div>
          <Navigation />
        </AppProvider>
      </body>
    </html>
  );
}
