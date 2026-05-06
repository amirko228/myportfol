import type { Metadata, Viewport } from 'next';
import { fontDisplay, fontSans, fontMono } from '@/styles/fonts';
import { Providers } from '@/components/providers/Providers';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { PageTransition } from '@/components/PageTransition';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://myportfol.dev'),
  title: {
    default: 'm/ — creative developer · folio',
    template: '%s · m/folio',
  },
  description:
    'Портфолио creative & full-stack developer-а из Каракола, Кыргызстан. Next.js, NestJS, Prisma, Three.js, GLSL.',
  keywords: ['creative developer', 'WebGL', 'Three.js', 'GLSL', 'portfolio', 'awwwards'],
  authors: [{ name: 'm/' }],
  openGraph: {
    title: 'm/ — creative developer',
    description: 'Сайты, шейдеры, моушн. Awwwards-уровня исполнение.',
    url: 'https://myportfol.dev',
    siteName: 'm/folio',
    locale: 'ru_RU',
    type: 'website',
    images: [{ url: '/og.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'm/ — creative developer',
    description: 'Сайты, шейдеры, моушн.',
    images: ['/og.jpg'],
  },
  robots: { index: true, follow: true },
  icons: { icon: '/favicon.svg' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)',  color: '#0A0A0A' },
    { media: '(prefers-color-scheme: light)', color: '#F2F0EB' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ru"
      className={`${fontDisplay.variable} ${fontSans.variable} ${fontMono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="grain antialiased">
        <Providers>
          <PageTransition />
          <Nav />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
