import type { Metadata } from 'next';
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { person } from '@/lib/data';
import SmoothScroll from '@/components/SmoothScroll';
import CustomCursor from '@/components/CustomCursor';
import PageLoader from '@/components/PageLoader';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const siteUrl = 'https://samirwankhede.dev';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${person.name} — ${person.role}`,
  description:
    'Portfolio of Samir Wankhede, a Frontend & MERN Stack Developer based in Pune, India, building interactive, high-performance web experiences with React and Node.js.',
  keywords: [
    'Samir Wankhede',
    'Frontend Developer',
    'MERN Stack Developer',
    'React Developer Pune',
    'Web Developer Portfolio',
  ],
  authors: [{ name: person.name, url: person.github }],
  openGraph: {
    title: `${person.name} — ${person.role}`,
    description: person.tagline,
    url: siteUrl,
    siteName: person.name,
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${person.name} — ${person.role}`,
    description: person.tagline,
  },
  robots: { index: true, follow: true },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: person.name,
  jobTitle: person.role,
  url: siteUrl,
  email: `mailto:${person.email}`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Pune',
    addressRegion: 'Maharashtra',
    addressCountry: 'IN',
  },
  sameAs: [person.github, person.linkedin],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="font-body antialiased">
        <a
          href="#main"
          className="fixed left-4 top-4 z-[400] -translate-y-24 rounded bg-signal px-4 py-2 font-mono text-xs text-bg transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <div className="grain" aria-hidden="true" />
        <PageLoader />
        <CustomCursor />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
