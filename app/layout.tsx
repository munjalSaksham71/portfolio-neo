import type { Metadata, Viewport } from 'next';
import { Instrument_Serif, Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { LenisProvider } from '@/components/providers/lenis-provider';
import { CustomCursor } from '@/components/cursor/custom-cursor';
import { IntroLoader } from '@/components/loader/intro-loader';
import { StickyNav } from '@/components/nav/sticky-nav';

const display_font = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap'
});

const sans_font = Geist({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap'
});

const mono_font = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap'
});

export const metadata: Metadata = {
  metadataBase: new URL('https://sakshammunjal.dev'),
  title: {
    default: 'Saksham Munjal — Frontend Engineer',
    template: '%s · Saksham Munjal'
  },
  description:
    'Frontend engineer crafting interfaces that move people, performantly. 3+ years building scalable, data-heavy React applications.',
  keywords: [
    'Saksham Munjal',
    'Frontend Engineer',
    'React',
    'Next.js',
    'TypeScript',
    'AG Grid',
    'Bengaluru'
  ],
  authors: [{ name: 'Saksham Munjal' }],
  openGraph: {
    title: 'Saksham Munjal — Frontend Engineer',
    description:
      'Frontend engineer crafting interfaces that move people, performantly.',
    type: 'website',
    locale: 'en_IN'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Saksham Munjal — Frontend Engineer'
  }
};

export const viewport: Viewport = {
  themeColor: '#0A0A0F',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display_font.variable} ${sans_font.variable} ${mono_font.variable}`}
      suppressHydrationWarning
    >
      <body>
        <a
          href="#top"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[10001] focus:px-4 focus:py-2 focus:bg-accent_molten focus:text-bg-base focus:rounded-full focus:font-mono focus:text-xs focus:uppercase focus:tracking-eyebrow"
        >
          Skip to content
        </a>
        <IntroLoader />
        <CustomCursor />
        <LenisProvider>
          <StickyNav />
          {children}
        </LenisProvider>
        <div className="grain_overlay" aria-hidden="true" />
        <div className="vignette_overlay" aria-hidden="true" />
      </body>
    </html>
  );
}
