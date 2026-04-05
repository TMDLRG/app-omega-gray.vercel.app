import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { AppProvider } from '@/lib/context';
import { Navigation } from '@/components/Navigation';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'The Abstractionist — Understanding Engine',
  description: 'An interactive application for deeply understanding Natural Reality — how your mind builds meaning, how parallel minds diverge, and how to navigate the space between reaction and response.',
  keywords: ['Natural Reality', 'meaning', 'happening', 'parallel minds', 'learning', 'understanding'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-[var(--color-bg)] text-[var(--color-text)]">
        <AppProvider>
          <div className="flex-1 flex flex-col pb-16 md:pb-0 md:pl-16">
            {children}
          </div>
          <Navigation />
        </AppProvider>
      </body>
    </html>
  );
}
